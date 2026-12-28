/**
 * POST /api/operate must never fire someone else's device. A share code stored on another
 * user's ActivityShare resolves to `crossUser: true`, and this route has none of the wearer's
 * own gates (cooldown, budget, approve-each, per-person limits, escalation cap, same-Activity
 * check, queue). Those live in POST /api/participants/:id/operate.
 *
 * Runs the real route. The database, PiShock's HTTP API and its broker socket are all local
 * stand-ins, so nothing here can reach PiShock.
 */
import assert from 'node:assert/strict';
import http from 'node:http';
import https from 'node:https';
import type { AddressInfo } from 'node:net';
import { after, before, beforeEach, describe, it, mock } from 'node:test';
import Fastify, { type FastifyInstance } from 'fastify';
import { WebSocketServer } from 'ws';

import { prisma } from '../src/server/db.js';
import type { AppEnv } from '../src/server/env.js';
import { closeAllBrokerSessions } from '../src/server/pishock/broker.js';
import { resetControlSnapshotCacheForTests } from '../src/server/pishock/client.js';
import { controlRoutes } from '../src/server/routes/control.js';

const WEARER = 'wearer-1';
const CALLER = 'caller-1';
const CODE = 'OLDCODE';

/** Prisma delegates are proxies that `mock.method` cannot patch; node runs each test file in its own process. */
function stubDb(model: string, method: string, impl: (query: never) => Promise<unknown>): void {
  (prisma as unknown as Record<string, Record<string, unknown>>)[model]![method] = impl;
}

type BrokerFrame = { target: string; mode: string };

describe('POST /api/operate with a share code of another user', () => {
  let app: FastifyInstance;
  let broker: WebSocketServer;
  let callerId = CALLER;
  const httpCommands: string[] = [];
  const brokerFrames: BrokerFrame[] = [];

  before(async () => {
    broker = new WebSocketServer({ port: 0, host: '127.0.0.1' });
    await new Promise<void>((resolve) => broker.once('listening', resolve));
    const { port } = broker.address() as AddressInfo;
    broker.on('connection', (ws) => {
      ws.on('message', (raw) => {
        const msg = JSON.parse((raw as Buffer).toString()) as {
          Operation: string;
          PublishCommands?: Array<{ Target: string; Body: { m: string } }>;
        };
        if (msg.Operation !== 'PUBLISH') return;
        for (const c of msg.PublishCommands ?? []) brokerFrames.push({ target: c.Target, mode: c.Body.m });
        ws.send(JSON.stringify({ IsError: false, Message: 'Publish successful' }));
      });
    });
    // `ws` opens wss:// through https.request; send every such request to the local broker.
    mock.method(https, 'request', (opts: http.RequestOptions) =>
      http.request({ ...opts, host: '127.0.0.1', port, defaultPort: 80, createConnection: undefined }),
    );
    mock.method(globalThis, 'fetch', async (url: string | URL | Request) => {
      const href = url instanceof Request ? url.url : String(url);
      if (/\/Shockers\/Operate/i.test(href)) httpCommands.push(href);
      return new Response('[]', { status: 200 });
    });

    const now = new Date();
    stubDb('discordUser', 'findUnique', async () => ({
      consentAt: now,
      emergencyStopShockerIds: [],
    }));
    stubDb('activityShare', 'findFirst', async (q: { where: { shareCode?: string } }) =>
      q.where.shareCode === CODE
        ? {
            discordUserId: WEARER,
            shockerId: 7,
            shockerName: 'Left leg',
            shareCode: CODE,
            hubClientId: '55',
            hubName: 'Hub',
            deviceMaxIntensity: 100,
            deviceMaxDurationMs: 15_000,
            enabled: true,
            paused: false,
            canShock: true,
            canVibrate: true,
            canBeep: true,
            canHold: true,
            requiredWarningLevel: 'none',
            maxIntensityStep: 1,
          }
        : null,
    );
    stubDb('activityBan', 'findUnique', async () => null);
    stubDb('globalBan', 'findFirst', async () => null);
    stubDb('piShockSession', 'findUnique', async () => null);
    stubDb('commandLog', 'create', async () => ({}));

    app = Fastify();
    app.addHook('preHandler', async (req) => {
      Object.assign(req, {
        discordUser: { id: callerId, username: callerId },
        hasConsent: true,
        pishockCreds: { userId: 1, username: 'caller', token: 'test-token' },
      });
    });
    await app.register(controlRoutes, { env: { tokenKey: 'x'.repeat(64) } as AppEnv });
  });

  beforeEach(() => {
    callerId = CALLER;
    httpCommands.length = 0;
    brokerFrames.length = 0;
    resetControlSnapshotCacheForTests();
  });

  after(async () => {
    closeAllBrokerSessions();
    await app?.close();
    for (const c of broker.clients) c.terminate();
    await new Promise((resolve) => broker.close(resolve));
    mock.restoreAll();
  });

  const operate = (body: Record<string, unknown>) =>
    app.inject({
      method: 'POST',
      url: '/api/operate',
      payload: { shareCode: CODE, intensity: 20, durationMs: 300, ...body },
    });

  for (const body of [
    { operation: 'shock' },
    { operation: 'vibrate' },
    { operation: 'beep' },
    { operation: 'warning' },
    { operation: 'hold' },
    { operation: 'shock', hold: true },
    { operation: 'shock', warningLevel: 'small' },
  ]) {
    it(`refuses ${JSON.stringify(body)} and sends nothing to the device`, async () => {
      const res = await operate(body);
      assert.deepEqual({ httpCommands, brokerFrames }, { httpCommands: [], brokerFrames: [] });
      assert.equal(res.statusCode, 403);
      assert.equal(res.json().code, 'CROSS_USER_ROUTE');
    });
  }

  it('still sends the END frame', async () => {
    const res = await operate({ operation: 'end' });
    assert.equal(res.statusCode, 200, res.body);
    assert.deepEqual(brokerFrames, [{ target: `c55-sops-${CODE}`, mode: 'e' }]);
    assert.deepEqual(httpCommands, []);
  });

  it('still lets the owner use their own stored code', async () => {
    callerId = WEARER;
    const res = await operate({ operation: 'vibrate' });
    assert.equal(res.statusCode, 200, res.body);
    assert.equal(httpCommands.length, 1);
  });
});

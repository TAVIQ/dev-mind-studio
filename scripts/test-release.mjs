import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { readProviderStream } from '../server/providerStream.ts';

process.env.DEVMIND_EMBEDDED = '1';
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'devmind-release-'));
process.env.DEVMIND_DATA_DIR = dataDir;
const core = (await import('node:module')).createRequire(import.meta.url)('../dist-server/server.cjs');
const { server, port } = await core.startServer({ port: 0, host: '127.0.0.1', dataDir, distDir: path.resolve('dist') });
const origin = 'http://127.0.0.1:' + port;
const health = origin + '/api/v1/health';
try {
  for (const bad of ['null', 'http://localhost:7777', origin + '0']) {
    const response = await fetch(health, { headers: { origin: bad } });
    assert.equal(response.status, 403);
  }
  const ok = await fetch(health, { headers: { origin } });
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get('cache-control'), 'no-store');
  assert(!fs.readFileSync('dist/sw.js','utf8').includes('devmind-api-cache'));
  const asset = fs.readdirSync('dist/assets').find(f => f.endsWith('.js'));
  const resource = await fetch(origin + '/assets/' + asset);
  assert.match(resource.headers.get('cache-control'), /immutable/);
  await resource.arrayBuffer();
  for (const [body, status] of [['{',400], [JSON.stringify({ name:'x'.repeat(262145) }),413]]) {
    const result = await fetch(origin + '/api/v1/auth/login', { method:'POST', headers:{'Content-Type':'application/json'}, body });
    assert.equal(result.status, status);
  }
  await assert.rejects(readProviderStream(new Response('x'.repeat(2097153)), '', () => {}), /size limit/);
  const bytes = new TextEncoder().encode('data: {"choices":[{"delta":{"content":"தமிழ்"}}]}\r\n\r\ndata: [DONE]\r\n\r\n');
  const split = new ReadableStream({start(c) {
    for (const byte of bytes) c.enqueue(Uint8Array.of(byte));
    c.close();
  }});
  assert.equal((await readProviderStream(new Response(split), '', () => {})).text, 'தமிழ்');
  const times = [];
  const start = performance.now();
  await Promise.all(Array.from({ length: 16 }, async () => {
    for (let i=0; i<64; i++) {
      const t = performance.now();
      const response = await fetch(i % 2 ? health : origin + '/api/v1/providers', {signal:AbortSignal.timeout(5000)});
      assert.equal(response.status,200);
      const data = await response.json();
      assert(i % 2 ? data.ok : data.presets.length);
      times.push(performance.now()-t);
    }
  }));
  times.sort((a,b)=>a-b);
  console.log('PASS release checks and',times.length,'local requests in',Math.round(performance.now()-start),'ms, p95',times[Math.floor(times.length*.95)].toFixed(1),'ms');
} finally {
  await new Promise(resolve=>server.close(resolve));
  fs.rmSync(dataDir,{recursive:true,force:true});
}

import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import ts from 'typescript';
import { BOARD_WIDTH, BOARD_HEIGHT, cardLayouts, connections, constrainCard, constrainView, fitBoard, pinPosition, zoomBoard } from '../lib/certificate-board.mjs';

const code = ts.transpileModule(await readFile(new URL('../lib/certificates.ts', import.meta.url), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { certificates, certificatePdfUrl, certificateImage } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

test('the collection covers every uploaded certificate, with small previews and resolvable original URLs', async () => {
  const originals = [];
  for (const folder of ['skill certificate', 'work certificate']) {
    const files = await readdir(new URL(`../public/${folder}/`, import.meta.url));
    originals.push(...files.filter(file => file.endsWith('.pdf')).map(file => `/${folder}/${file}`));
  }
  assert.deepEqual(certificates.map(item => item.documentPath).sort(), originals.sort());
  assert.equal(new Set(certificates.map(item => item.id)).size, certificates.length);
  let thumbnails = 0;
  for (const item of certificates) {
    assert.equal(decodeURIComponent(certificatePdfUrl(item)), item.documentPath);
    assert.ok(cardLayouts[item.id], `Missing board layout: ${item.id}`);
    for (const size of ['thumb', 'preview']) {
      const file = new URL(`../public${certificateImage(item, size)}`, import.meta.url);
      const data = await readFile(file);
      assert.equal(data.subarray(8, 12).toString(), 'WEBP');
      if (size === 'thumb') thumbnails += (await stat(file)).size;
    }
  }
  assert.ok(thumbnails < 200_000, 'The thumbnail collection should remain below 200 KB');
  assert.equal(certificates.find(item => item.id === 'aws-cloud').kind, 'Course completion');
  assert.equal(certificates.find(item => item.id === 'work-recommendation').kind, 'Work recommendation');
});

test('board fit keeps the full archive visible at desktop and narrow touch sizes', () => {
  for (const [width, height] of [[1100, 670], [720, 480], [338, 420]]) {
    const view = fitBoard(width, height);
    assert.ok(view.x >= 15 && view.y >= 15);
    assert.ok(view.x + BOARD_WIDTH * view.scale <= width - 15);
    assert.ok(view.y + BOARD_HEIGHT * view.scale <= height - 15);
    assert.deepEqual(zoomBoard(view, 0.0001, width, height), view, 'Zoom out stops at the readable full-board overview');
  }
});

test('zoom preserves the center while pan limits prevent losing the board', () => {
  const width = 1100, height = 670;
  const initial = fitBoard(width, height);
  const zoomed = zoomBoard(initial, 2, width, height);
  for (const [axis, center] of [['x', width / 2], ['y', height / 2]]) {
    assert.ok(Math.abs((center - initial[axis]) / initial.scale - (center - zoomed[axis]) / zoomed.scale) < 0.001);
  }
  const maximum = constrainView({ x: 1e8, y: 1e8, scale: 100 }, width, height);
  assert.equal(maximum.scale, 2.2);
  assert.ok(maximum.x <= 16 && maximum.y <= 16);
  const minimum = constrainView({ x: -1e8, y: -1e8, scale: 2 }, width, height);
  assert.ok(minimum.x + BOARD_WIDTH * minimum.scale >= width - 16);
  assert.ok(minimum.y + BOARD_HEIGHT * minimum.scale >= height - 16);
});

test('cards stay inside the frame and thread endpoints track their pins', () => {
  for (const id of Object.keys(cardLayouts)) {
    const card = cardLayouts[id];
    const low = constrainCard(id, -1e6, -1e6);
    const high = constrainCard(id, 1e6, 1e6);
    assert.ok(low.x >= 40 && low.y >= 40);
    assert.ok(high.x + card.width <= BOARD_WIDTH - 40);
    assert.ok(high.y + card.height <= BOARD_HEIGHT - 40);
    const a = pinPosition(id, low), b = pinPosition(id, { x: low.x + 15, y: low.y + 25 });
    assert.ok(Math.abs(b.x - a.x - 15) < 0.001 && Math.abs(b.y - a.y - 25) < 0.001);
  }
  for (const [from, to] of connections) {
    assert.equal(certificates.find(item => item.id === from).family, 'eshe');
    assert.equal(certificates.find(item => item.id === to).family, 'eshe');
  }
});

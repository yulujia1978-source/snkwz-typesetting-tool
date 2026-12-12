const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const manifest = require('../manifest.json');
require('../materials/catalog.js');
const { records, themes } = globalThis.WechatMaterialCatalog;
test('curated offline catalog contains the approved designs and their source metadata', () => {
  assert.equal(records.length, 30);
  assert.equal(new Set(records.map(item => item.id)).size, 30);
  assert.equal(new Set(records.map(item => item.name)).size, 30);
  assert.equal(new Set(records.map(item => item.html || item.style)).size, 30);
  assert.equal(themes.length, 3);
  for (const [group, count] of Object.entries({ 正文: 22, 引导: 1, 分割: 6, 背景: 1 })) {
    assert.equal(records.filter(item => item.group === group).length, count, group);
  }
  for (const item of records) {
    assert.ok(item.theme && item.keywords.length && item.source.license === "MIT" && item.source.sha.length === 40 && item.source.paths.length, item.id);
    if (item.group === '分割') {
      const gif = require('node:fs').readFileSync(path.join(__dirname, '../assets/dividers', item.id.slice(4) + '.gif'));
      assert.ok(item.html.includes('data:image/gif;base64,' + gif.toString('base64')));
      assert.ok(gif.includes('NETSCAPE2.0'));
      assert.equal(gif.readUInt16LE(6), 10 * gif.readUInt16LE(8));
      continue;
    }
    assert.doesNotMatch(item.html, /<(?:script|iframe|img)\b|url\s*\(/i, item.id);
    assert.match(item.color, /^#[\da-f]{6}$/i);
    if (item.group === '背景') assert.ok(item.style);
    else assert.match(item.html, /\{\{text\}\}/);
  }
});

test('catalog filtering, metadata search, editable insert, pack filtering, persistence and round trip', async (t) => {
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }) });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  page.setDefaultTimeout(6500);
  const errors = [];
  const requests = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => {
    const url = route.request().url();
    if (!url.startsWith('https://mp.weixin.qq.com/')) {
      requests.push(url);
      return route.abort();
    }
    return route.fulfill({ contentType: 'text/html', body: '<meta charset="utf-8"><div class="js_editor_area"><div contenteditable="true"><p>原正文</p></div></div>' });
  });
  await page.addInitScript(() => {
    const listeners = [];
    const read = () => JSON.parse(localStorage.getItem('fixture-storage') || '{}');
    window.chrome ??= {};
    window.chrome.storage = {
      onChanged: { addListener: callback => listeners.push(callback) },
      local: {
        async get(key) {
          const data = read();
          return typeof key === 'string' ? { [key]: data[key] } : data;
        },
        async set(entries) {
          const data = read();
          const changes = {};
          for (const [key, value] of Object.entries(entries)) {
            changes[key] = { oldValue: data[key], newValue: value };
            data[key] = value;
          }
          localStorage.setItem('fixture-storage', JSON.stringify(data));
          for (const callback of listeners) callback(changes, 'local');
        }
      }
    };
  });

  async function boot() {
    await page.goto('https://mp.weixin.qq.com/editor');
    const definition = manifest.content_scripts.find(entry => entry.css);
    for (const file of definition.js) await page.addScriptTag({ path: path.join(__dirname, '..', file) });
    await page.addStyleTag({ path: path.join(__dirname, '../styles.css') });
    await page.locator('#oclaw-html-source-button').click();
  }

  await boot();
  const tiles = page.locator('[data-material-id]');
  const editor = page.locator('.js_editor_area [contenteditable]');
  assert.equal(await tiles.count(), 22);
  await page.getByText("在这里输入你的正文内容。", { exact: true }).first().waitFor();
  for (const name of ['简洁描边', '错层信息窗', '火箭提示框']) {
    assert.equal(await page.getByRole('button', { name, exact: true }).count(), 0);
  }
  await page.getByLabel('设计风格').selectOption('纸本装饰');
  await page.getByRole('searchbox').fill('窗格 顶栏');
  await page.getByText('1–1 / 1 款').waitFor();
  assert.equal(await tiles.count(), 1);
  await editor.evaluate(node => {
    node.focus();
    document.getSelection().collapse(node.querySelector('p').firstChild, 1);
  });
  await page.getByLabel('素材文字').fill('<是文字>\n可编辑');
  await page.locator('.oclaw-layout-fields input[type=color]').evaluate(input => {
    input.value = '#a0b1c2';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.getByRole('button', { name: '三色窗格正文框', exact: true }).click();
  assert.match(await editor.innerHTML(), /#a0b1c2/i);
  assert.match(await editor.innerHTML(), /&lt;是文字&gt;<br>可编辑/);
  assert.equal(requests.length, 0);

  await page.locator('.oclaw-material-pack summary').click();
  const file = page.locator('.oclaw-material-pack input[type=file]');
  const upload = data => file.setInputFiles({
    name: 'materials.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(data))
  });
  const pack = materials => ({ format: 'snkwz-material-pack', version: 1, materials });
  await upload(pack(records));
  await page.getByText(/已保存 0 款，跳过重复 30 款、无效 0 款/).waitFor();
  await upload(pack([
    { id: 'new-card', name: '导入的分割线', html: '<p onclick="" style="color:{{color}}"><strong>{{text}}</strong></p><script type="application/json">{}</script><img src="https://cdn.example.invalid/example.png">', defaultText: '本地素材' },
    { id: 'duplicate-card', name: '重复分割线', html: '<p style="color:{{color}}"><strong>{{text}}</strong></p>' },
    { name: '坏条目', html: 42 }
  ]));
  await page.getByText(/已保存 1 款，跳过重复 1 款、无效 1 款/).waitFor();
  await page.getByLabel('自定义名称').fill('正文存档');
  await page.getByRole('button', { name: '保存当前正文为素材' }).click();
  await page.getByText(/已保存 1 款，跳过重复 0 款、无效 0 款/).waitFor();
  await boot();
  const tabs = page.getByRole('navigation', { name: '素材分类' });
  await tabs.getByRole('button', { name: '分割', exact: true }).click();
  await page.getByLabel('设计风格').selectOption('自定义');
  await page.getByRole('button', { name: '导入的分割线', exact: true }).waitFor();
  assert.equal(await tiles.count(), 1);
  await page.locator('.oclaw-material-pack summary').click();
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: '导出我的素材' }).click();
  const download = await downloadPromise;
  const exported = JSON.parse(await fs.readFile(await download.path(), 'utf8'));
  assert.equal(exported.materials.length, 2);
  assert.equal(exported.materials.find(item => item.id === 'new-card').group, '分割');
  assert.doesNotMatch(exported.materials.find(item => item.id === 'new-card').html, /script|onclick|cdn\.example/);
  assert.match(exported.materials.find(item => item.name === '正文存档').html, /\{\{text\}\}/);
  assert.deepEqual(errors, []);
});

import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { once } from 'node:events';
const files = { '/demo.html': 'text/html', '/demo.js': 'text/javascript', '/fixture-directive.json': 'application/json' };
const server = createServer(async (req, res) => {
  if (!Object.hasOwn(files, req.url)) return res.writeHead(404).end();
  try { res.writeHead(200, { 'Content-Type': files[req.url], 'Cache-Control': 'no-store' }).end(await readFile(req.url.slice(1))); }
  catch { res.destroy(); }
}).listen(0, '127.0.0.1');
await once(server, 'listening');
const url = `http://127.0.0.1:${server.address().port}/demo.html`;
let browser;
try {
  browser = await chromium.launch();
  for (const [label, options] of Object.entries({ desktop: { viewport: {width: 1100, height: 720} }, phone: { viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } })) {
    const page = await browser.newPage(options);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(url);
    const button = page.getByRole('button', {name: 'Short update'});
    await button.waitFor({timeout: 5000}).catch(error => { throw new Error(`${errors.join('\n')}\n${error.message}`); });
    const bounds = await button.boundingBox();
    assert.ok(bounds.height >= 44);
    assert.ok(await page.evaluate(() => innerWidth === document.documentElement.scrollWidth));
    await page.screenshot({path: `${label}.png`});
    await (label === 'phone' ? button.tap() : button.click());
    assert.deepEqual(await page.evaluate(() => messages), [{target: 'launch-chat', message: 'OpenUI card response: {"card":"Choose a launch update","kind":"choice","label":"Short update"}'}]);
    assert.ok(await button.isDisabled());
    await page.evaluate(() => mountCard());
    // The Desktop window capture listener must see an editable, not the shadow host.
    await page.evaluate(() => {
      window.addEventListener('keydown', e => {
        if (e.key.length === 1 && !(e.target instanceof HTMLInputElement)) e.preventDefault();
      }, { capture: true });
    });
    const note = page.getByRole('textbox', {name: 'Note for the agent'});
    await note.pressSequentially('Include the rollout date.');
    assert.equal(await note.inputValue(), 'Include the rollout date.');
    await page.getByRole('button', {name: 'Send note'}).click();
    assert.deepEqual(await page.evaluate(() => messages[1]), {target: 'launch-chat', message: 'OpenUI card response: {"card":"Choose a launch update","kind":"note","label":"Note for the agent","value":"Include the rollout date."}'});
    assert.ok(await note.isDisabled());
    assert.ok(await button.isDisabled());
    await page.evaluate(() => mountCard('different-chat'));
    await button.click();
    assert.equal(await page.getByRole('status').textContent(), 'Could not send. Open this chat and try again.');
    assert.equal(await page.evaluate(() => messages.length), 2);
    await assert.rejects(page.evaluate(() => {
      const body = "Greenfield Commons Community Garden opens Saturday, Dec 6th — 42 raised beds, a tool library, a communal herb spiral, compost stations, and a kids' zone. Opening event 10am–2pm with free seedlings, a guided tour, and a potluck picnic. What kind of update would you like?";
      const program = `root = ReplyCard("🌱 Community Garden Launch", ${JSON.stringify(body)}, [Choice("Short update"), Choice("Detailed update"), Note("Note for the agent", "Send note")])`;
      return window.openuiDemo.parseCard(encodeURIComponent(program));
    }), /Literal strings are limited/);
    const rejected = await page.evaluate(() => ['root = Nope("hi")', 'root = ReplyCard("x", "y", [root])', 'root = ReplyCard("x", "y", []) trailing', String.raw`root = ReplyCard("\u001b", "y", [])`].map(s => {
      try { window.openuiDemo.parseCard(encodeURIComponent(s)); return false; } catch { return true; }
    }));
    assert.deepEqual(rejected, [true, true, true, true]);
    assert.deepEqual(errors, []);
    console.log(`${label}: stylesheet render, choice and note messages, wrong-chat refusal, four malformed programs rejected`);
    await page.close();
  }
} finally { await browser?.close(); server.close(); }

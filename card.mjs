import * as core from '@openuidev/lang-core';
import { checkProgram } from 'glide-static';
import { shell, state } from 'ephemeral-shell';

const text = { type: 'string' };
const properties = {
  ReplyCard: { title: text, body: text, actions: { type: 'array', items: {} } },
  Choice: { label: text },
  Note: { label: text, submit: text },
};
const catalog = Object.fromEntries(Object.entries(properties).map(([name, props]) => [name, { properties: props }]));
const schema = {
  properties: Object.fromEntries(Object.keys(properties).map(name => [name, {}])),
  $defs: Object.fromEntries(Object.entries(properties).map(([name, props]) => [name, {
    type: 'object', properties: props, required: Object.keys(props), additionalProperties: false,
  }])),
};
const safe = (value, max) => {
  if (typeof value !== 'string' || !value.trim() || value.length > max || /[\p{Cc}\p{Cf}]/u.test(value)) throw Error('Invalid card text');
  return value.trim();
};

export function parseCard(encoded) {
  if (typeof encoded !== 'string' || !encoded || encoded.length > 1800) throw Error('Invalid card source');
  const source = decodeURIComponent(encoded);
  const count = checkProgram(core, source, catalog);
  const { root, meta } = core.createParser(schema, 'ReplyCard').parse(source);
  if (meta.incomplete || meta.statementCount !== count || meta.errors.length || meta.unresolved.length || meta.orphaned.length || root?.typeName !== 'ReplyCard') throw Error('Invalid OpenUI program');
  const { title, body, actions } = root.props;
  if (!Array.isArray(actions) || actions.length > 4) throw Error('Invalid actions');
  const controls = actions.map(({ typeName, props }) => {
    const label = safe(props?.label, 48);
    if (typeName === 'Choice') return { kind: 'choice', label };
    if (typeName === 'Note') return { kind: 'note', label, submit: safe(props.submit, 48) };
    throw Error('Unknown action');
  });
  if (new Set(controls.map(c => c.label)).size !== controls.length || controls.filter(c => c.kind === 'note').length > 1) throw Error('Duplicate or excessive fields');
  return { title: safe(title, 80), body: safe(body, 256), controls };
}

export function renderCard({ attrs, sessionId, streaming }, submit) {
  if (streaming) return null;
  const card = parseCard(attrs.program);
  const host = document.createElement('div');
  const surface = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = APP_CSS.replace(/^:root\s*\{/m, ':host {') + `
    :host {display:block;min-width:0;font:15px/1.5 var(--h-font);color:var(--h-fg)}
    .eu-card{width:100%;max-width:none;min-width:0}
    .eu-b p{margin-block:0 12px;overflow-wrap:anywhere}
    .eu-btn{min-height:44px}
    ::slotted(.openui-form){display:grid;gap:8px;justify-items:start;min-width:0}
    .feedback{margin:8px 0 0;color:var(--h-fg);font-size:13px}
    .feedback:empty{display:none}
  `;
  const body = document.createElement('div');
  const paragraph = document.createElement('p'); paragraph.textContent = card.body;
  const feedback = document.createElement('p'); feedback.className = 'feedback'; feedback.setAttribute('role', 'status');
  body.append(paragraph);
  let sent = false;
  const send = (kind, label, value) => {
    if (sent) return;
    const event = JSON.stringify({ card: card.title, kind, label, ...(value ? { value } : {}) });
    try { sent = typeof sessionId === 'string' && !!sessionId.trim() && sessionId !== 'new' && submit(sessionId, `OpenUI card response: ${event}`) === true; }
    catch { sent = false; }
    feedback.textContent = sent ? 'Sent to this chat.' : 'Could not send. Open this chat and try again.';
    if (sent) {
      for (const root of [surface, host]) {
        root.querySelectorAll('button, input').forEach(el => { el.disabled = true; });
      }
    }
  };
  const button = label => {
    const el = document.createElement('button'); el.type = 'button'; el.className = 'eu-btn'; el.textContent = label; return el;
  };
  const choices = [];
  for (const control of card.controls) {
    if (control.kind === 'choice') {
      const el = button(control.label); el.onclick = () => send('choice', control.label); choices.push(el);
    } else {
      const form = document.createElement('form'); form.className = 'openui-form';
      const label = document.createElement('label'); label.textContent = control.label;
      const input = document.createElement('input'); input.required = true; input.maxLength = 256; label.append(input);
      const el = button(control.submit); el.type = 'submit'; el.classList.add('primary');
      // Desktop handles printable keys on window capture. An input inside a
      // shadow root looks like a div there, so the composer steals the text.
      // Slot the native form as a unit to preserve label, Enter and validation.
      const slot = document.createElement('slot'); slot.name = 'note'; form.slot = slot.name;
      label.style.cssText = 'display:grid;gap:4px;width:100%;min-width:0';
      input.style.cssText = 'box-sizing:border-box;width:100%;min-width:0;min-height:44px;padding:8px;font:inherit;color:inherit;background:transparent;border:1px solid var(--h-input);border-radius:var(--r)';
      el.style.cssText = 'min-height:44px;padding:7px 13px;border-radius:var(--r);background:var(--a,var(--h-primary));color:var(--a-ink,#fff);border:0;font-size:13px;font-weight:500;cursor:pointer';
      form.append(label, el); host.append(form); body.append(slot);
      form.onsubmit = event => { event.preventDefault(); try { send('note', control.label, safe(input.value, 256)); } catch { feedback.textContent = 'Enter a short, single-line response.'; } };
    }
  }
  body.append(feedback);
  state.base ??= { bg: '#fcfcfc', card: '#ffffff', fg: '#18181b', mutedFg: '#575761', primary: '#1b4ed8' };
  const el = shell({ name: card.title, id: 'hermes-openui' }, 'reply', { verb: 'OpenUI card', body, foot: choices });
  el.querySelector('.eu-h button')?.remove();
  surface.append(style, el);
  return host;
}

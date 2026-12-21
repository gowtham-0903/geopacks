// Exercise the real React form locally without contacting Web3Forms or Analytics.
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';
import { quotePath, quoteOptions } from '../src/config/ranges.js';

const dom = new JSDOM('<div id="test"></div>', { url: 'https://www.geopacks.in/' });
const { window } = dom;
Object.assign(globalThis, { window, document: window.document, IS_REACT_ACT_ENVIRONMENT: true });
const { act, createElement } = await import('react');
const { createRoot } = await import('react-dom/client');
const { MemoryRouter } = await import('react-router-dom');
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' });
const calls = [];
const events = [];
let success = false;
window.gtag = (...args) => events.push(args);
globalThis.fetch = async (_, options) => {
  calls.push(JSON.parse(options.body));
  return { ok: success, json: async () => ({ success }) };
};
const root = createRoot(document.getElementById('test'));
try {
  const { default: InquiryForm } = await server.ssrLoadModule('/src/components/forms/InquiryForm.jsx');
  const field = (name) => document.querySelector('[name="' + name + '"]');
  const change = async (name, value) => {
    const element = field(name);
    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(element), 'value').set;
    await act(async () => {
      setter.call(element, value);
      element.dispatchEvent(new window.Event(element.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
    });
  };
  const chat = () => new URL(document.querySelector('form a[href^="https://wa.me/"]').href).searchParams.get('text');
  const submit = () => act(async () => {
    document.querySelector('form').dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
  });
  const mount = async (url) => act(async () => {
    root.render(createElement(MemoryRouter, {
      key: url, initialEntries: [url], future: { v7_startTransition: true, v7_relativeSplatPath: true },
    }, createElement(InquiryForm)));
  });
  for (const [label, type] of Object.entries(quoteOptions)) {
    await mount(quotePath(type, label));
    assert.equal(field('productType').value, type);
    assert.equal(field('selectedProduct').value, label);
    assert(chat().includes(label));
  }
  await change('productType', 'PET Jars');
  assert.equal(field('selectedProduct').value, '');
  assert(!field('selectedProduct').textContent.includes('Bottle'));
  const jar = Object.keys(quoteOptions).find((key) => key.startsWith('Square Jar'));
  await change('selectedProduct', jar);
  await submit();
  assert.equal(calls.length, 0);
  await change('companyName', 'Local test');
  await change('phone', '0000000000');
  await change('quantity', 'Trial quantity');
  await change('location', 'Pollachi');
  assert(chat().includes(jar));
  assert(!/Local test|0000000000|Trial quantity|Pollachi/.test(chat()));
  await submit();
  assert.equal(calls[0]['Selected Product'], jar);
  assert.equal(events.length, 0);
  assert.equal(field('selectedProduct').value, jar);
  assert(document.body.textContent.includes("couldn't send"));
  success = true;
  await submit();
  assert.equal(calls.length, 2);
  assert.equal(field('companyName').value, '');
  assert.deepEqual(events, [['event', 'generate_lead', { product_type: 'PET Jars' }]]);
  console.log('Verified all quote choices, type changes, validation, failed sends and successful retry.');
} finally {
  await act(async () => root.unmount());
  await server.close();
  dom.window.close();
}

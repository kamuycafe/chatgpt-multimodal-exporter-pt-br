const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");

const script = readFileSync(join(__dirname, "..", "chatgpt-multimodal-exporter-pt-br.user.js"), "utf8");
const panelSource = script.slice(script.indexOf("  const PANEL_SETTINGS_KEY"), script.indexOf("  function Toaster2"));

function mountPanel(collapsed) {
  let saved = JSON.stringify({ position: { right: 40, bottom: 50 }, collapsed });
  const context = {
    localStorage: {
      getItem: () => saved,
      setItem: (_, value) => { saved = value; }
    },
    useCredentialStatus: () => ({ status: {} }),
    useAutoSave: () => ({}),
    A$2: value => ({ current: value }),
    d$1: value => [typeof value === "function" ? value() : value, () => {}],
    _$2: () => {},
    y$2: () => {},
    u$2: (type, props) => ({ type, props }),
    ExportJsonButton: () => {},
    DownloadFilesButton: () => {},
    ActionButtons: () => {}
  };
  const renderFloatingEntry = runInNewContext(panelSource + "\nFloatingEntry;", context);
  function render() {
    const panel = renderFloatingEntry();
    const [controls, content] = panel.props.children;
    const [grip, toggle] = controls.props.children;
    return { grip, toggle: toggle.props, content: content.props };
  }
  return { render, savedSettings: () => JSON.parse(saved) };
}

test("the compact button shows GPT Exporter, a decorative SVG mug and the expansion tooltip", () => {
  const { render } = mountPanel(true);
  const { grip, toggle, content } = render();
  const [mug, label] = toggle.children;

  assert.equal(label, "GPT Exporter");
  assert.equal(toggle.title, "Expandir painel do exportador");
  assert.equal(toggle["aria-label"], toggle.title);
  assert.equal(toggle["aria-expanded"], false);
  assert.match(toggle.className, /\bcgptx-mini-expand\b/);
  assert.equal(mug.type, "svg");
  assert.equal(mug.props["aria-hidden"], "true");
  assert.equal(mug.props.stroke, "currentColor");
  assert.equal(mug.props.width, 14);
  assert.equal(mug.props.height, 14);
  assert.equal(grip, false);
  assert.equal(content.hidden, true);
});

test("one click expands the panel and retains its saved drag position", () => {
  const { render, savedSettings } = mountPanel(true);
  render().toggle.onClick();

  assert.deepEqual(savedSettings(), { position: { right: 40, bottom: 50 }, collapsed: false });
  const { grip, toggle, content } = render();
  assert.equal(toggle.children, "Recolher");
  assert.equal(toggle.title, undefined);
  assert.equal(toggle["aria-expanded"], true);
  assert.equal(content.hidden, false);
  assert.equal(typeof grip.props.onPointerDown, "function");
  assert.equal(typeof grip.props.onPointerMove, "function");
  assert.equal(typeof grip.props.onPointerUp, "function");
});

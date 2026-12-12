// Genera una copia de los modulos del proyecto para abrir index.html sin Vite.
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const sources = [];
function walk(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) walk(full);
    else if (/\.jsx?$/.test(item.name)) sources.push(full);
  }
}
walk(path.join(root, 'src'));
const modules = sources.map(file => {
  const id = path.relative(root, file).split(path.sep).join('/');
  const result = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    fileName: file, reportDiagnostics: true,
    compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.React, esModuleInterop: true }
  });
  const errors = result.diagnostics.filter(d => d.category === ts.DiagnosticCategory.Error);
  if (errors.length) throw new Error(errors.map(d => ts.flattenDiagnosticMessageText(d.messageText, '\n')).join('\n'));
  return JSON.stringify(id) + ': function(module, exports, require, React) {\n' + result.outputText + '\n}';
});
const output = `// Archivo generado desde src/. No editar manualmente.\n(function () {\n  const modules = {\n${modules.join(',\n')}\n  };\n  const cache = {};\n  function resolve(from, request) {\n    const parts = from.split('/'); parts.pop();\n    for (const segment of request.split('/')) {\n      if (segment === '..') parts.pop();\n      else if (segment !== '.') parts.push(segment);\n    }\n    return parts.join('/');\n  }\n  function load(id) {\n    if (id === 'react') return window.React;\n    if (id === 'react-dom/client') return window.ReactDOM;\n    if (id === 'react-router-dom') return window.ReactRouterDOM;\n    if (id.endsWith('.css')) return {};\n    if (cache[id]) return cache[id].exports;\n    if (!modules[id]) throw new Error('Modulo no encontrado: ' + id);\n    const module = { exports: {} }; cache[id] = module;\n    modules[id](module, module.exports, name => load(name.startsWith('.') ? resolve(id, name) : name), window.React);\n    return module.exports;\n  }\n  try { load('src/main.jsx'); } catch (error) { console.error(error); window.showStartupError(); }\n})();\n`;
fs.writeFileSync(path.join(root, 'public', 'direct-app.js'), output);
console.log('Vista directa actualizada: ' + sources.length + ' modulos.');

import { useMemo } from 'react';

const KEYWORDS = new Set([
  'import', 'from', 'as', 'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or',
  'pass', 'break', 'continue', 'True', 'False', 'None', 'try', 'except', 'with', 'class',
  'const', 'let', 'var', 'function', 'new', 'true', 'false', 'null', 'undefined',
  'using', 'namespace', 'std', 'include', 'public', 'private', 'static', 'void', 'switch', 'case',
]);

const BUILTINS = new Set([
  'sys', 'stdin', 'read', 'split', 'int', 'float', 'str', 'list', 'dict', 'set', 'len', 'range', 'print',
  'enumerate', 'min', 'max', 'sum', 'abs', 'sorted', 'map', 'main', 'solve',
  'require', 'fs', 'readFileSync', 'Number', 'String', 'Array', 'Map', 'Set', 'Math', 'console', 'log', 'slice',
  'cin', 'cout', 'vector', 'string', 'stack', 'unordered_map', 'Scanner', 'System', 'out', 'println', 'nextInt', 'nextLong', 'next',
]);

const TOKEN_REGEX =
  /(#[^\n]*|\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

function highlightCode(code) {
  const parts = [];
  let lastIndex = 0;
  let match;
  TOKEN_REGEX.lastIndex = 0;

  while ((match = TOKEN_REGEX.exec(code)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: code.slice(lastIndex, match.index), cls: 'text-slate-200' });
    }
    const tok = match[0];
    let cls = 'text-slate-100';

    if (tok.startsWith('#include')) {
      cls = 'text-[#C586C0]';
    } else if (tok.startsWith('#') || tok.startsWith('//') || tok.startsWith('/*')) {
      cls = 'text-[#6A9955] italic';
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('`')) {
      cls = 'text-[#CE9178]';
    } else if (/^\d/.test(tok)) {
      cls = 'text-[#B5CEA8]';
    } else if (KEYWORDS.has(tok)) {
      cls = tok === 'import' || tok === 'from' || tok === 'return' || tok === 'if' || tok === 'else' || tok === 'for' || tok === 'while'
        ? 'text-[#C586C0]'
        : 'text-[#569CD6]';
    } else if (BUILTINS.has(tok)) {
      cls = tok === 'main' || tok === 'solve' || tok === 'print' || tok === 'log' || tok === 'println'
        ? 'text-[#DCDCAA]'
        : 'text-[#4EC9B0]';
    }

    parts.push({ text: tok, cls });
    lastIndex = TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < code.length) {
    parts.push({ text: code.slice(lastIndex), cls: 'text-slate-200' });
  }
  return parts;
}

export default function CodeEditor({ code, onChange, onPaste }) {
  const lines = Math.max(14, code.split('\n').length);
  const tokens = useMemo(() => highlightCode(code), [code]);

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const { selectionStart, selectionEnd } = e.target;
      const next = code.slice(0, selectionStart) + '    ' + code.slice(selectionEnd);
      onChange(next);
      requestAnimationFrame(() => {
        e.target.selectionStart = e.target.selectionEnd = selectionStart + 4;
      });
    }
  };

  return (
    <div className="flex-1 min-h-[180px] bg-black text-slate-100 font-mono text-[13px] leading-6 flex overflow-auto relative">
      {/* Line Number Gutter */}
      <div className="bg-[#080808] text-neutral-500 select-none text-right py-3 px-3 shrink-0 border-r border-neutral-900">
        {Array.from({ length: lines }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>

      {/* Stacked Syntax-Highlighted Pre + Transparent Textarea */}
      <div className="relative flex-1 min-w-0 grid">
        <pre
          aria-hidden="true"
          className="col-start-1 row-start-1 m-0 p-3 font-mono text-[13px] leading-6 whitespace-pre pointer-events-none select-none overflow-hidden"
        >
          {tokens.map((t, idx) => (
            <span key={idx} className={t.cls}>
              {t.text}
            </span>
          ))}
          {code.endsWith('\n') ? ' ' : ''}
        </pre>

        <textarea
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onPaste={onPaste}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          className="col-start-1 row-start-1 w-full h-full bg-transparent text-transparent caret-white selection:bg-blue-500/35 p-3 resize-none focus:outline-none font-mono text-[13px] leading-6 whitespace-pre overflow-hidden"
        />
      </div>
    </div>
  );
}


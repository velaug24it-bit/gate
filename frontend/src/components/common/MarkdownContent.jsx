import katex from 'katex';
import 'katex/dist/katex.min.css';

const renderMathHtml = (tex, displayMode = false) => {
  try {
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return tex;
  }
};

const formatInline = (text, keyPrefix = 'in') => {
  if (!text) return null;
  const tokens = text.split(/(\$\$[^$]+\$\$|\$[^$]+\$|\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((tok, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (!tok) return null;

    if (tok.startsWith('$$') && tok.endsWith('$$') && tok.length > 4) {
      return (
        <span
          key={key}
          className="inline-block align-middle mx-1"
          dangerouslySetInnerHTML={{ __html: renderMathHtml(tok.slice(2, -2), false) }}
        />
      );
    }

    if (tok.startsWith('$') && tok.endsWith('$') && tok.length > 2) {
      return (
        <span
          key={key}
          className="inline-block align-middle mx-0.5"
          dangerouslySetInnerHTML={{ __html: renderMathHtml(tok.slice(1, -1), false) }}
        />
      );
    }

    if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
      return (
        <strong key={key} className="font-semibold text-surface-900 dark:text-white">
          {formatInline(tok.slice(2, -2), key)}
        </strong>
      );
    }

    if (tok.startsWith('`') && tok.endsWith('`') && tok.length > 2) {
      return (
        <code
          key={key}
          className="px-1.5 py-0.5 rounded bg-surface-100 dark:bg-surface-800 text-primary-600 dark:text-primary-400 font-mono text-xs"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }

    return tok;
  });
};

const MarkdownContent = ({ content, className = '' }) => {
  if (!content) return null;
  const lines = content.split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Fenced code blocks
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push(
        <pre
          key={`code-${i}`}
          className="my-4 p-4 rounded-xl bg-surface-900 text-surface-100 overflow-x-auto text-xs font-mono leading-relaxed"
        >
          {lang && (
            <div className="text-[10px] uppercase tracking-wider text-surface-400 mb-2">
              {lang}
            </div>
          )}
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      i++;
      continue;
    }

    // Display math blocks $$ ... $$ (single-line or multi-line)
    if (trimmed.startsWith('$$')) {
      if (trimmed.endsWith('$$') && trimmed.length > 4) {
        const tex = trimmed.slice(2, -2).trim();
        blocks.push(
          <div
            key={`math-${i}`}
            className="my-3 py-3 px-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/40 text-center overflow-x-auto text-surface-900 dark:text-surface-100"
            dangerouslySetInnerHTML={{ __html: renderMathHtml(tex, true) }}
          />
        );
        i++;
        continue;
      } else {
        const mathLines = [trimmed.slice(2)];
        i++;
        while (i < lines.length && !lines[i].trim().endsWith('$$')) {
          mathLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) {
          mathLines.push(lines[i].trim().slice(0, -2));
        }
        blocks.push(
          <div
            key={`math-${i}`}
            className="my-3 py-3 px-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/40 text-center overflow-x-auto text-surface-900 dark:text-surface-100"
            dangerouslySetInnerHTML={{ __html: renderMathHtml(mathLines.join('\n'), true) }}
          />
        );
        i++;
        continue;
      }
    }

    // Markdown tables
    if (trimmed.startsWith('|')) {
      const tableRows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const raw = lines[i].trim();
        if (!/^\|[\s\-:|]+\|$/.test(raw)) {
          const cells = raw.split('|').slice(1, -1).map(c => c.trim());
          tableRows.push(cells);
        }
        i++;
      }
      if (tableRows.length > 0) {
        const [header, ...body] = tableRows;
        blocks.push(
          <div
            key={`table-${i}`}
            className="my-4 overflow-x-auto rounded-xl border border-surface-200 dark:border-surface-800"
          >
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface-100 dark:bg-surface-800/80 text-surface-900 dark:text-white font-semibold">
                <tr>
                  {header.map((h, ci) => (
                    <th key={ci} className="px-4 py-2.5">
                      {formatInline(h, `th-${i}-${ci}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                {body.map((row, ri) => (
                  <tr key={ri} className="hover:bg-surface-50 dark:hover:bg-surface-800/40">
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className="px-4 py-2.5 text-surface-700 dark:text-surface-300"
                      >
                        {formatInline(cell, `td-${i}-${ri}-${ci}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      continue;
    }

    // Blockquotes
    if (trimmed.startsWith('> ')) {
      blocks.push(
        <blockquote
          key={i}
          className="my-2 pl-4 border-l-4 border-primary-500 bg-primary-50/40 dark:bg-primary-950/20 py-2 pr-3 rounded-r-lg text-sm text-surface-700 dark:text-surface-300"
        >
          {formatInline(trimmed.slice(2), `bq-${i}`)}
        </blockquote>
      );
      i++;
      continue;
    }

    // Headings
    if (trimmed.startsWith('# ')) {
      blocks.push(
        <h1 key={i} className="text-2xl font-bold text-surface-900 dark:text-white mt-5 mb-3">
          {formatInline(trimmed.slice(2), `h1-${i}`)}
        </h1>
      );
    } else if (trimmed.startsWith('## ')) {
      blocks.push(
        <h2
          key={i}
          className="text-lg font-bold text-surface-900 dark:text-white mt-5 mb-2 border-b border-surface-100 dark:border-surface-800 pb-1"
        >
          {formatInline(trimmed.slice(3), `h2-${i}`)}
        </h2>
      );
    } else if (trimmed.startsWith('### ')) {
      blocks.push(
        <h3 key={i} className="text-base font-semibold text-surface-900 dark:text-white mt-4 mb-1.5">
          {formatInline(trimmed.slice(4), `h3-${i}`)}
        </h3>
      );
    } else if (/^\s{2,}[-*]\s+/.test(line)) {
      // Nested bullet item
      blocks.push(
        <li
          key={i}
          className="ml-10 list-[circle] text-sm text-surface-700 dark:text-surface-300 leading-relaxed my-1"
        >
          {formatInline(trimmed.replace(/^[-*]\s+/, ''), `nli-${i}`)}
        </li>
      );
    } else if (/^[-*]\s+/.test(trimmed)) {
      blocks.push(
        <li
          key={i}
          className="ml-5 list-disc text-sm text-surface-700 dark:text-surface-300 leading-relaxed my-1"
        >
          {formatInline(trimmed.replace(/^[-*]\s+/, ''), `li-${i}`)}
        </li>
      );
    } else if (/^\d+\.\s+/.test(trimmed)) {
      blocks.push(
        <li
          key={i}
          className="ml-5 list-decimal text-sm text-surface-700 dark:text-surface-300 leading-relaxed my-1"
        >
          {formatInline(trimmed.replace(/^\d+\.\s+/, ''), `oli-${i}`)}
        </li>
      );
    } else if (trimmed === '') {
      blocks.push(<div key={i} className="h-2" />);
    } else {
      blocks.push(
        <p key={i} className="text-sm text-surface-700 dark:text-surface-300 leading-relaxed my-1.5">
          {formatInline(trimmed, `p-${i}`)}
        </p>
      );
    }

    i++;
  }

  return <div className={`space-y-0.5 ${className}`}>{blocks}</div>;
};

export default MarkdownContent;

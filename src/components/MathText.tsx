import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  block?: boolean;
  className?: string;
}

function stripMathDelimiters(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length >= 4) {
    return trimmed.slice(2, -2).trim();
  }
  if (trimmed.startsWith('$') && trimmed.endsWith('$') && trimmed.length >= 2) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function renderInlineMarkdown(segment: string): React.ReactNode {
  const tokens = segment.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length >= 2) {
      return (
        <code
          key={i}
          className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-[0.88em] text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length >= 4) {
      return (
        <strong key={i} className="font-semibold text-neutral-900 dark:text-neutral-100">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{tok}</React.Fragment>;
  });
}

/**
 * Renders text with inline $...$, display $$...$$ LaTeX blocks via KaTeX,
 * and inline `code` / **bold** formatting.
 * If block=true, strips any outer $ or $$ delimiters and renders as display math.
 */
export const MathText: React.FC<MathTextProps> = ({ text, block = false, className = '' }) => {
  if (block) {
    const expr = stripMathDelimiters(text);
    const html = katex.renderToString(expr, {
      displayMode: true,
      throwOnError: false,
      strict: false,
    });
    return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
  }

  // Split by $$...$$ or $...$
  const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          const expr = part.slice(2, -2).trim();
          const html = katex.renderToString(expr, {
            displayMode: true,
            throwOnError: false,
            strict: false,
          });
          return <span key={idx} className="my-1 block" dangerouslySetInnerHTML={{ __html: html }} />;
        }
        if (part.startsWith('$') && part.endsWith('$')) {
          const expr = part.slice(1, -1).trim();
          const html = katex.renderToString(expr, {
            displayMode: false,
            throwOnError: false,
            strict: false,
          });
          return <span key={idx} dangerouslySetInnerHTML={{ __html: html }} />;
        }
        return <React.Fragment key={idx}>{renderInlineMarkdown(part)}</React.Fragment>;
      })}
    </span>
  );
};

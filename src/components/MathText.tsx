import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  block?: boolean;
  className?: string;
}

/**
 * Renders text with inline $...$ and display $$...$$ LaTeX blocks via KaTeX.
 * If block=true, treats the entire string as display LaTeX directly.
 */
export const MathText: React.FC<MathTextProps> = ({ text, block = false, className = '' }) => {
  if (block) {
    const html = katex.renderToString(text, {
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
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};

import React from 'react';
import { headingSlug } from '../../data/resourcesConfig';

function renderInlineCode(text) {
  const parts = String(text).split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[#101827] dark:text-[#14B8A6] font-mono text-[0.88em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export default function MarkdownContent({ content = '' }) {
  const lines = String(content || '').split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i += 1;
      continue;
    }

    if (line.startsWith('```')) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push({ type: 'code', content: codeLines.join('\n') });
      continue;
    }

    if (line.startsWith('## ')) {
      const text = line.slice(3).trim();
      blocks.push({ type: 'h2', id: headingSlug(text), text });
      i += 1;
      continue;
    }

    if (line.startsWith('### ')) {
      const text = line.slice(4).trim();
      blocks.push({ type: 'h3', id: headingSlug(text), text });
      i += 1;
      continue;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      const items = [];
      while (
        i < lines.length &&
        (lines[i].trim().startsWith('- ') || lines[i].trim().startsWith('* '))
      ) {
        items.push(lines[i].trim().slice(2).trim());
        i += 1;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, '').trim());
        i += 1;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('##') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('- ') &&
      !lines[i].trim().startsWith('* ') &&
      !/^\d+\.\s/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ type: 'p', text: paraLines.join(' ') });
  }

  return (
    <div className="space-y-5 text-[#263244] dark:text-slate-200 leading-relaxed">
      {blocks.map((block, idx) => {
        if (block.type === 'h2') {
          return (
            <h2
              key={idx}
              id={block.id}
              className="scroll-mt-24 text-2xl font-extrabold text-[#101827] dark:text-white pt-4 border-t border-slate-100 dark:border-slate-800 first:pt-0 first:border-0"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === 'h3') {
          return (
            <h3
              key={idx}
              id={block.id}
              className="scroll-mt-24 text-lg font-bold text-[#101827] dark:text-white pt-2"
            >
              {block.text}
            </h3>
          );
        }
        if (block.type === 'ul') {
          return (
            <ul key={idx} className="space-y-2 pl-5 list-disc marker:text-[#14B8A6]">
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="text-[15px] sm:text-base">
                  {renderInlineCode(item)}
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === 'ol') {
          return (
            <ol key={idx} className="space-y-2 pl-5 list-decimal marker:text-[#FF6B1A] marker:font-bold">
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="text-[15px] sm:text-base">
                  {renderInlineCode(item)}
                </li>
              ))}
            </ol>
          );
        }
        if (block.type === 'code') {
          return (
            <pre
              key={idx}
              className="p-4 rounded-xl bg-[#101827] text-slate-100 text-xs sm:text-sm font-mono overflow-x-auto border border-slate-800"
            >
              <code>{block.content}</code>
            </pre>
          );
        }
        return (
          <p key={idx} className="text-[15px] sm:text-base leading-7">
            {renderInlineCode(block.text)}
          </p>
        );
      })}
    </div>
  );
}

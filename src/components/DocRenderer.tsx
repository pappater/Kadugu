import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { DocBlock } from '../types/docs';
import { AinthinaiInteractive } from './AinthinaiInteractive';
import { GlossaryExplorer } from './GlossaryExplorer';
import { QuizCard } from './QuizCard';
import { VerseBreakdownCard } from './VerseBreakdownCard';
import { WordBreakerLab } from './WordBreakerLab';

interface DocRendererProps {
  blocks: DocBlock[];
  onNavigate: (pageId: string) => void;
}

function HeroImageBlock({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = src.startsWith('/')
    ? `${import.meta.env.BASE_URL.replace(/\/$/, '')}${src}`
    : src;

  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--bg-subtle)]">
        {!failed ? (
          <img
            src={resolvedSrc}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-6 text-center text-[15px] text-[var(--text-secondary)]">
            கடுகு — எளிய தமிழ் இலக்கணக் கையேடு
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="border-t border-[var(--border-hairline)] px-4 py-2.5 text-[12.5px] text-[var(--text-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function DocRenderer({ blocks, onNavigate }: DocRendererProps) {
  return (
    <div className="tamil-prose space-y-5">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'hero-image':
            return (
              <HeroImageBlock
                key={index}
                src={block.src}
                alt={block.alt}
                caption={block.caption}
              />
            );

          case 'heading':
            if (block.level === 2) {
              return (
                <h2
                  key={block.id}
                  id={block.id}
                  className="pt-6 text-[22px] sm:text-[24px] font-bold tracking-tight text-[var(--text-primary)] border-t border-[var(--border-hairline)] first:border-t-0 first:pt-0"
                >
                  {block.text}
                </h2>
              );
            }
            return (
              <h3
                key={block.id}
                id={block.id}
                className="pt-3 text-[18px] font-semibold text-[var(--text-primary)]"
              >
                {block.text}
              </h3>
            );

          case 'paragraph':
            return (
              <p
                key={index}
                className="text-[15.5px] leading-[1.88] text-[var(--text-secondary)]"
              >
                {block.text}
              </p>
            );

          case 'analogy':
            return (
              <div
                key={index}
                className="my-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-5"
              >
                <div className="text-[12.5px] font-semibold text-[var(--accent)]">
                  {block.title}
                </div>
                <p className="mt-1.5 text-[15px] leading-[1.85] text-[var(--text-primary)]">
                  {block.text}
                </p>
              </div>
            );

          case 'callout': {
            const toneBg =
              block.tone === 'key'
                ? 'bg-[var(--accent-soft)] border-[var(--accent-border)]'
                : 'bg-[var(--bg-surface)] border-[var(--border-hairline)]';
            return (
              <div key={index} className={`my-6 rounded-xl border p-5 ${toneBg}`}>
                <div className="text-[13px] font-semibold text-[var(--accent)]">
                  {block.title}
                </div>
                <p className="mt-1.5 text-[14.5px] leading-[1.82] text-[var(--text-primary)]">
                  {block.text}
                </p>
              </div>
            );
          }

          case 'list':
            return (
              <ul
                key={index}
                className="my-4 space-y-2.5 pl-5 list-disc marker:text-[var(--accent)] text-[15px] leading-[1.8] text-[var(--text-secondary)]"
              >
                {block.items.map((item, idx) => (
                  <li key={idx}>
                    {item.lead && (
                      <strong className="font-semibold text-[var(--text-primary)] mr-1.5">
                        {item.lead}
                      </strong>
                    )}
                    {item.text}
                  </li>
                ))}
              </ul>
            );

          case 'table':
            return (
              <div key={index} className="my-6">
                {block.data.caption && (
                  <div className="mb-2 text-[12.5px] text-[var(--text-muted)]">
                    {block.data.caption}
                  </div>
                )}
                <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                  <table className="w-full text-left border-collapse text-[14px]">
                    <thead>
                      <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[12.5px] font-semibold text-[var(--text-secondary)]">
                        {block.data.headers.map((header, i) => (
                          <th key={i} className="px-4 py-3 whitespace-nowrap">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-hairline)]">
                      {block.data.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[var(--bg-canvas)] transition-colors">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 align-top leading-[1.7] ${
                                cIdx === 0
                                  ? 'font-semibold text-[var(--text-primary)] whitespace-nowrap'
                                  : 'text-[var(--text-secondary)]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );

          case 'comparison':
            return (
              <div key={index} className="my-6">
                {block.title && (
                  <div className="mb-2.5 text-[12.5px] font-semibold text-[var(--text-muted)]">
                    {block.title}
                  </div>
                )}
                <div className="grid gap-3 sm:grid-cols-2">
                  {block.pairs.map((pair, pIdx) => (
                    <div
                      key={pIdx}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[14.5px]">
                        <span className="font-tamil-serif font-semibold text-[var(--accent)]">
                          {pair.literary}
                        </span>
                        <span className="text-[var(--text-muted)]" aria-hidden="true">
                          →
                        </span>
                        <span className="font-semibold text-[var(--text-primary)]">
                          {pair.spoken}
                        </span>
                      </div>
                      <p className="mt-2 text-[12.5px] leading-[1.7] text-[var(--text-secondary)]">
                        {pair.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );

          case 'formula-grid':
            return (
              <div key={index} className="my-6">
                {block.title && (
                  <div className="mb-2.5 text-[12.5px] font-semibold text-[var(--text-muted)]">
                    {block.title}
                  </div>
                )}
                <div className="grid gap-3 sm:grid-cols-2">
                  {block.items.map((item, fIdx) => (
                    <div
                      key={fIdx}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.parts.map((part, pIdx) => (
                          <span key={pIdx} className="inline-flex items-center gap-1.5">
                            {pIdx > 0 && (
                              <span className="font-tamil-mono text-[12.5px] text-[var(--text-muted)]">
                                +
                              </span>
                            )}
                            <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 font-tamil-mono text-[13px] font-medium text-[var(--text-primary)]">
                              {part}
                            </span>
                          </span>
                        ))}
                      </div>
                      <div className="mt-2.5 text-[15px] font-bold text-[var(--accent)]">
                        = {item.result}
                      </div>
                      <div className="mt-1 text-[12.5px] leading-[1.65] text-[var(--text-secondary)]">
                        {item.meaning}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );

          case 'steps':
            return (
              <div key={index} className="my-6 space-y-3">
                {block.items.map((step) => (
                  <div
                    key={step.number}
                    className="flex gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5"
                  >
                    <div className="font-tamil-mono tabular-nums text-[15px] font-semibold text-[var(--accent)] shrink-0 pt-0.5">
                      {step.number}.
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] leading-[1.8] text-[var(--text-secondary)]">
                        {step.description}
                      </p>
                      {step.example && (
                        <div className="mt-2 font-tamil-mono text-[13px] text-[var(--text-primary)] bg-[var(--bg-subtle)] rounded-md px-3 py-1.5 inline-block">
                          {step.example}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            );

          case 'quick-links':
            return (
              <div key={index} className="my-6 grid gap-3 sm:grid-cols-2">
                {block.items.map((link) => (
                  <button
                    key={link.pageId}
                    type="button"
                    onClick={() => onNavigate(link.pageId)}
                    className="group rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 text-left transition-colors hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-[15px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                        {link.title}
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)] mt-0.5" />
                    </div>
                    <p className="mt-1.5 text-[13px] leading-[1.7] text-[var(--text-secondary)]">
                      {link.description}
                    </p>
                  </button>
                ))}
              </div>
            );

          case 'verse-card':
            return <VerseBreakdownCard key={index} verseId={block.verseId} />;

          case 'quiz':
            return <QuizCard key={block.quiz.id} quiz={block.quiz} />;

          case 'ainthinai-explorer':
            return <AinthinaiInteractive key={index} />;

          case 'word-breaker-lab':
            return <WordBreakerLab key={index} />;

          case 'glossary-explorer':
            return <GlossaryExplorer key={index} />;

          default:
            return null;
        }
      })}
    </div>
  );
}

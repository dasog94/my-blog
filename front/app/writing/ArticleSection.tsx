import type { Post } from "../posts";

type Section = Post["sections"][number];

export function ArticleSection({ section }: { section: Section }) {
  const { title, headingLevel, paragraphs, table, sources } = section;
  return (
    <section>
      {title && (headingLevel === 3 ? (
        <h3 className="mb-4 font-serif text-xl leading-snug">{title}</h3>
      ) : <h2>{title}</h2>)}
      {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {table && (
        <div className="overflow-x-auto" role="region" aria-label={title} tabIndex={0}>
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm leading-relaxed">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr>{table.headers.map(header => <th key={header} scope="col" className="border-b p-2">{header}</th>)}</tr>
            </thead>
            <tbody>
              {table.rows.map(([label, ...cells]) => (
                <tr key={label} className="border-b border-[var(--line)] align-top">
                  <th scope="row" className="min-w-28 p-2">{label}</th>
                  {cells.map((cell, index) => (
                    <td key={table.headers[index + 1]} className="p-2">
                      {typeof cell === "string" ? cell : cell.map(link => (
                        <a key={link.url} className="block whitespace-nowrap underline" href={link.url}>{link.title}</a>
                      ))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {sources?.map(source => <p key={source.url}><a className="text-link" href={source.url}>{source.title}</a></p>)}
    </section>
  );
}

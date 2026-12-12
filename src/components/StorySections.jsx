import { KINETIC_FX, SECTIONS } from '../data/portfolioData';

function KineticHeading({ as: Tag, lines, effect }) {
  let charIndex = 0;
  const fullText = lines.join(' ');

  return (
    <Tag aria-label={fullText} style={{ '--from': effect }}>
      {lines.map((line, lineIdx) => {
        const words = line.split(' ');
        return (
          <span key={lineIdx}>
            {lineIdx > 0 && <br />}
            {words.map((word, wordIdx) => (
              <span key={wordIdx}>
                {wordIdx > 0 && ' '}
                <span className="w" aria-hidden="true">
                  {[...word].map((ch, cIdx) => {
                    const idx = charIndex++;
                    return (
                      <span
                        key={cIdx}
                        className="ch"
                        style={{ '--i': idx }}
                      >
                        {ch}
                      </span>
                    );
                  })}
                </span>
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}

export function StorySections({ mainRef, activeIndices }) {
  return (
    <main id="m" ref={mainRef}>
      {SECTIONS.map((sec, idx) => (
        <section key={sec.id} id={sec.id}>
          <div className={`in${activeIndices.has(idx) ? ' on' : ''}`}>
            <KineticHeading
              as={idx === 0 ? 'h1' : 'h2'}
              lines={sec.lines}
              effect={KINETIC_FX[idx % KINETIC_FX.length]}
            />
            <p>{sec.description}</p>
            <div className="links">
              {sec.links.map((link, lIdx) =>
                link.url ? (
                  <a
                    key={lIdx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ) : (
                  <span key={lIdx}>{link.label}: link coming soon</span>
                )
              )}
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}

import { compareNotes, compareOptions, compareRows, compareSources } from "@/content/data";
import { Reveal } from "./Reveal";

/** Aurchards vs FD, mutual funds, shares and property. Table on desktop, swipeable cards on phones. */
export function Comparison({ id = "compare", showSources = false, tone = "cream" }: { id?: string; showSources?: boolean; tone?: "" | "cream" }) {
  return (
    <section className={`section${tone ? ` section--${tone}` : ""}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">How it compares</span>
          <h2 id={`${id}-title`}>
            Aurchards next to the <em className="accent">usual options</em>
          </h2>
          <p>
            What you own, how it earns, how it grows and what you get to enjoy, side by side.
          </p>
        </Reveal>

        <Reveal className="table-wrap compare-table">
          <table className="data data--compare">
            <caption className="sr-only">Aurchards compared with fixed deposits, equity mutual funds, direct shares and residential property</caption>
            <thead>
              <tr>
                <th scope="col">Compare</th>
                {compareOptions.map((o) => (
                  <th scope="col" key={o.key} className={o.key === "exora" ? "is-exora" : undefined}>
                    {o.label}
                    <span>{o.sub}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {compareOptions.map((o) => (
                    <td key={o.key} className={o.key === "exora" ? `is-exora${r.exoraWins ? " is-win" : ""}` : undefined}>
                      {r.values[o.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <div className="compare-cards m-carousel" aria-label="Comparison, one option per card">
          {compareOptions.map((o) => (
            <article key={o.key} className={`compare-card${o.key === "exora" ? " compare-card--exora" : ""}`}>
              <header>
                <h3>{o.label}</h3>
                <span>{o.sub}</span>
              </header>
              <dl>
                {compareRows.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.values[o.key]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <div className="footnote">
          {compareNotes.map((n) => (<p key={n} style={{ margin: "0 0 .25rem" }}>{n}</p>))}
          {showSources ? (
            <p style={{ marginTop: ".5rem" }}>
              Sources:{" "}
              {compareSources.map((s, i) => (
                <span key={s.url}>
                  {i ? " · " : ""}
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-link" style={{ borderBottomWidth: 1, fontWeight: 600 }}>{s.label}</a>
                </span>
              ))}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

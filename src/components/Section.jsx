import { useState } from 'react';
import { Link } from 'react-router-dom';
import Art from './Art.jsx';
import Form from './Form.jsx';
import site from '../site.js';

const Head = ({ title, intro }) =>
  title ? (
    <div className="head">
      <h2>{title}</h2>
      {intro && <p className="intro">{intro}</p>}
    </div>
  ) : null;

function Cta({ c, i }) {
  return <Link to={c.to} className={`btn ${i > 0 ? 'btn--ghost' : ''}`}>{c.label}</Link>;
}

function Hero({ d }) {
  return (
    <section className={`hero hero--${d.variant || 'split'}`}>
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1>
            {d.accent && d.title.includes(d.accent)
              ? <>{d.title.split(d.accent)[0]}<span className="hl">{d.accent}</span>{d.title.split(d.accent)[1]}</>
              : d.title}
          </h1>
          <p className="lead">{d.text}</p>
          {d.sub && <p className="subline">{d.sub}</p>}
          <div className="actions">{d.cta?.map((c, i) => <Cta key={c.to + c.label} c={c} i={i} />)}</div>
          {d.facts && (
            <ul className="facts">
              {d.facts.map((f) => <li key={f}>{f}</li>)}
            </ul>
          )}
        </div>
        {d.art && <Art kind={d.art.kind} seed={d.art.seed} label={d.art.label} />}
      </div>
    </section>
  );
}

function Cards({ d }) {
  return (
    <section className="section">
      <div className="container">
        <Head title={d.title} intro={d.intro} />
        <div className={`grid grid--${d.columns || 3}`}>
          {d.items.map((it) => (
            <article className="card" key={it.title}>
              {it.art && <Art kind={it.art.kind} seed={it.art.seed} />}
              {it.meta && <p className="meta">{it.meta}</p>}
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              {it.to && <Link className="more" to={it.to}>{it.toLabel || 'Read more'}</Link>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery({ d }) {
  return (
    <section className="section">
      <div className="container">
        <Head title={d.title} intro={d.intro} />
        <div className="grid grid--3 gallery">
          {d.items.map((it) => (
            <figure className="tile" key={it.title}>
              <Art kind={it.art.kind} seed={it.art.seed} label={it.title} />
              <figcaption>
                <strong>{it.title}</strong>
                <span>{it.meta}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Menu({ d }) {
  const [tab, setTab] = useState(0);
  const g = d.groups[tab];
  return (
    <section className="section">
      <div className="container narrow">
        <Head title={d.title} intro={d.intro} />
        <div className="tabs" role="tablist" aria-label="Menu sections">
          {d.groups.map((x, i) => (
            <button key={x.name} role="tab" id={`tab-${i}`} aria-selected={i === tab} aria-controls="menu-panel" className={i === tab ? 'on' : ''} onClick={() => setTab(i)}>
              {x.name}
            </button>
          ))}
        </div>
        <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
          {g.note && <p className="muted">{g.note}</p>}
          <ul className="menu">
            {g.items.map((it) => (
              <li key={it.name}>
                <div>
                  <h3>{it.name}{it.tag && <span className="tag">{it.tag}</span>}</h3>
                  <p>{it.desc}</p>
                </div>
                <span className="price">{it.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Schedule({ d }) {
  return (
    <section className="section">
      <div className="container">
        <Head title={d.title} intro={d.intro} />
        <div className="scroll">
          <table>
            <caption className="sr">{d.title}</caption>
            <thead>
              <tr>{d.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
            </thead>
            <tbody>
              {d.rows.map((r) => (
                <tr key={r[0] + r[1]}>
                  {r.map((c, i) => (i === 0 ? <th scope="row" key={i}>{c}</th> : <td key={i}>{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {d.note && <p className="muted small">{d.note}</p>}
      </div>
    </section>
  );
}

function Pricing({ d }) {
  return (
    <section className="section">
      <div className="container">
        <Head title={d.title} intro={d.intro} />
        <div className="grid grid--3 plans">
          {d.plans.map((p) => (
            <article key={p.name} className={`card plan ${p.highlight ? 'plan--hi' : ''}`}>
              {p.highlight && <p className="meta">Most chosen</p>}
              <h3>{p.name}</h3>
              <p className="amount">{p.price}<span>{p.per}</span></p>
              <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <Link className="btn" to={p.to || '/contact'}>{p.cta || 'Choose plan'}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq({ d }) {
  return (
    <section className="section">
      <div className="container narrow">
        <Head title={d.title} intro={d.intro} />
        {d.items.map((q) => (
          <details key={q.q}>
            <summary>{q.q}</summary>
            <p>{q.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Process({ d }) {
  return (
    <section className="section">
      <div className="container">
        <Head title={d.title} intro={d.intro} />
        <ol className="steps">
          {d.steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Text({ d }) {
  return (
    <section className="section">
      <div className="container split">
        <h2>{d.title}</h2>
        <div className="prose">{d.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
      </div>
    </section>
  );
}

function Hours({ d }) {
  return (
    <section className="section">
      <div className="container split">
        <div>
          <h2>{d.title}</h2>
          {d.intro && <p className="intro">{d.intro}</p>}
        </div>
        <dl className="hours">
          {d.rows.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Cta2({ d }) {
  return (
    <section className="band">
      <div className="container">
        <h2>{d.title}</h2>
        {d.text && <p>{d.text}</p>}
        <Link className="btn" to={d.to}>{d.button}</Link>
      </div>
    </section>
  );
}

function FormSection({ d }) {
  const c = site.contact;
  return (
    <section className="section">
      <div className="container split">
        <div>
          <h2>{d.title}</h2>
          {d.intro && <p className="intro">{d.intro}</p>}
          <p className="contact-lines">
            <a href={`mailto:${c.email}`}>{c.email}</a><br />
            <a href={`tel:${c.phone.replace(/[^+\d]/g, '')}`}>{c.phone}</a>{c.address && <><br />{c.address}</>}
          </p>
        </div>
        <Form data={d} />
      </div>
    </section>
  );
}

const ICONS = {
  code: <path d="M9 8l-5 4 5 4M15 8l5 4-5 4M13.5 5l-3 14" />,
  bolt: <path d="M13 3L5 13h6l-1 8 8-11h-6z" />,
  gem: <path d="M6 4h12l3 5-9 11L3 9zM3 9h18M9 4l-2 5 5 11 5-11-2-5" />,
  support: <path d="M4 14v-2a8 8 0 0116 0v2M4 14h3v5H4zM17 14h3v5h-3zM20 19c0 1.5-2 2.5-5 2.5" />,
};

function Features({ d }) {
  return (
    <section className="features">
      <div className="container">
        <ul>
          {d.items.map((it) => (
            <li key={it.title}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[it.icon]}</svg>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const MAP = { features: Features, hero: Hero, cards: Cards, gallery: Gallery, menu: Menu, schedule: Schedule, pricing: Pricing, faq: Faq, process: Process, text: Text, hours: Hours, cta: Cta2, form: FormSection };

export default function Section({ data }) {
  const C = MAP[data.type];
  return C ? <C d={data} /> : null;
}

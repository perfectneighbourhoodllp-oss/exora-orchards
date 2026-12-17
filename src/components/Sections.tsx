import Image from "next/image";
import Link from "next/link";
import { grades, journey, process, risks } from "@/content/data";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";
import { IconChart, IconDeed, IconGrad, IconLeaf } from "./Icons";
import { PomWhole, growthIcons } from "./Pomegranate";

const L = (n: number) => `₹${n.toFixed(2)} L`;

export function UspBand() {
  const c = site.claims;
  const usps = [
    {
      icon: <IconDeed />,
      value: "100%",
      title: "Land in your name",
      body: "Bought directly from the farmer through a registered sale deed, with mutation, farmer passbook & khata transferred to your name.",
    },
    {
      icon: <IconChart />,
      value: c.incomeRange,
      title: c.incomeLabel,
      body: "Your 70% share of pooled farm profit at full bearing. Income from your own farmland.",
    },
    {
      icon: <IconGrad />,
      value: "IIM",
      title: "Alumnus-led leadership",
      body: "Led by an IIM Mumbai alumnus, from the team behind Exora Farms, 100% sold out.",
    },
    {
      icon: <IconLeaf />,
      value: `${c.pomegranateExperienceYears}+`,
      title: "Years of pomegranate expertise",
      body: <>Soil and plant health is led by our <strong>microbiologist</strong>, {site.microbiologist.name}, who has spent 15 years only on pomegranate farming.</>,
    },
  ];
  return (
    <div className="usp-band">
      <div className="container">
        <Reveal className="usp-grid m-list">
          {usps.map((u) => (
            <div className="usp" key={u.title}>
              <div className="usp__value">{u.value}</div>
              <div className="usp__title">{u.title}</div>
              <p>{u.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </div>
  );
}

export function Process() {
  return (
    <div className="steps m-list">
      {process.map((p, i) => (
        <Reveal className="step" key={p.title} delay={i * 80}>
          <span className="step__num">0{i + 1}</span>
          <h3>{p.title}</h3>
          <p>{p.body}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function Timeline() {
  return (
    <ol className="timeline" style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {journey.map((j, i) => (
        <Reveal as="li" className="timeline__item" key={j.tag} delay={i * 90}>
          <span className="timeline__dot">{growthIcons[i]}</span>
          <span className="timeline__tag">{j.tag === "Y0" ? "Year 0" : j.tag.replace("Y", "Year ").replace("+", " onward")}</span>
          <h3>{j.title}</h3>
          <p>{j.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export function Grades() {
  return (
    <div className="grid grid-3 m-list">
      {grades.map((g, i) => (
        <Reveal className="card grade" key={g.grade} delay={i * 80}>
          <PomWhole className="grade__fruit" size={[64, 52, 40][i]} />
          <div className="grade__meta">
            <span className="grade__letter">{g.grade}</span>
            <span className="grade__share">≈ {g.share}% OF CROP</span>
          </div>
          <h3>{g.title}</h3>
          <p>{g.body}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function RiskList() {
  return (
    <div className="risk-list">
      {risks.map((r) => (
        <Reveal className="risk" key={r.risk}>
          <h3>{r.risk}</h3>
          <div>
            <span className="risk__label">What it means</span>
            <p>{r.means}</p>
          </div>
          <div>
            <span className="risk__label">How we manage it</span>
            <p>{r.manage}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Team({ showLink = false }: { showLink?: boolean }) {
  const mb = site.microbiologist;
  return (
    <>
      <div className="grid grid-3 m-list">
        {site.team.map((p: Omit<(typeof site.team)[number], "photo"> & { photo?: string }, i) => (
          <Reveal className="card person" key={p.name} delay={i * 80}>
            {p.photo ? (
              <div className="person__avatar person__avatar--photo">
                <Image src={p.photo} alt={`Portrait of ${p.name}`} fill sizes="96px" />
              </div>
            ) : (
              <div className="person__avatar" aria-hidden="true">{p.initials}</div>
            )}
            <h3>{p.name}</h3>
            <span className="person__role">{p.role}</span>
            <p>{p.bio}</p>
            <ul className="person__links">
              {p.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-link">{l.label}</a>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
        <Reveal className="card person" delay={240}>
          <div className="person__avatar person__avatar--photo">
            <Image src={mb.photo} alt={`Portrait of ${mb.name}`} fill sizes="96px" />
          </div>
          <h3>{mb.name}</h3>
          <span className="person__role">{mb.title}</span>
          <p>{mb.bio}</p>
          <ul className="person__links">
            {mb.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-link">{l.label}</a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      {showLink ? (
        <p className="mt-2">
          <Link href="/about" className="text-link">Meet the team</Link>
        </p>
      ) : null}
    </>
  );
}

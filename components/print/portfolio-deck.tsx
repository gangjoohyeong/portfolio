import {
  portfolioData,
  type DeckShot,
  type Project,
} from "@/data/portfolio-data";
import { calcExperience, withBasePath } from "@/lib/site";

/**
 * 포트폴리오 PDF — 장표(슬라이드)형.
 * A4 가로 한 장이 장표 하나이며, 이미지가 크게 보이도록 프로젝트마다
 * "개요 장표(설명 + 대표 이미지)" 뒤에 나머지 이미지를 한 장씩 별도 장표로 이어 붙입니다.
 * 이미지와 캡션은 data/portfolio-data.ts 의 deckShots 에서 관리합니다.
 */

const d = portfolioData;

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function shotsOf(p: Project): DeckShot[] {
  return p.deckShots ?? (p.images ?? []).map((src) => ({ src, caption: "" }));
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function Shot({ shot, alt }: { shot: DeckShot; alt: string }) {
  return (
    <figure className="d-shot">
      <div className="d-shot-frame">
        <img src={withBasePath(shot.src)} alt={shot.caption || alt} />
      </div>
    </figure>
  );
}

function Highlight({ text }: { text: string }) {
  const idx = text.indexOf(": ");
  if (idx === -1) return <li>{text}</li>;
  return (
    <li>
      <b>{text.slice(0, idx)}</b>
      <span>{text.slice(idx + 2)}</span>
    </li>
  );
}

function Contact() {
  const p = d.personal;
  return (
    <dl className="d-contact">
      <div>
        <dt>이메일</dt>
        <dd>{p.email}</dd>
      </div>
      <div>
        <dt>전화</dt>
        <dd>{p.phone}</dd>
      </div>
      <div>
        <dt>GitHub</dt>
        <dd>{displayUrl(p.github)}</dd>
      </div>
      <div>
        <dt>LinkedIn</dt>
        <dd>{displayUrl(p.linkedin)}</dd>
      </div>
    </dl>
  );
}

type Slide =
  | { kind: "cover" }
  | { kind: "profile" }
  | { kind: "overview"; project: Project; no: number }
  | { kind: "brief"; items: { project: Project; no: number }[] }
  | { kind: "shot"; project: Project; no: number; shot: DeckShot; at: number };

function buildSlides(): Slide[] {
  const slides: Slide[] = [{ kind: "cover" }, { kind: "profile" }];
  d.projects.forEach((project, i) => {
    const no = i + 1;
    // 이미지가 없는 프로젝트는 글이 짧으므로, 바로 앞도 그런 프로젝트면 한 장에 나란히 넣는다
    if (shotsOf(project).length === 0) {
      const prev = slides[slides.length - 1];
      if (prev.kind === "brief" && prev.items.length < 2) {
        prev.items.push({ project, no });
      } else {
        slides.push({ kind: "brief", items: [{ project, no }] });
      }
      return;
    }
    slides.push({ kind: "overview", project, no });
    shotsOf(project)
      .slice(1)
      .forEach((shot, j) =>
        slides.push({ kind: "shot", project, no, shot, at: j + 2 }),
      );
  });
  return slides;
}

function CoverSlide() {
  const p = d.personal;
  const exp = calcExperience(p.experienceSince);
  return (
    <div className="d-cover">
      <div className="d-cover-main">
        <p className="d-cover-kicker">포트폴리오</p>
        <h1>
          {p.name}
          <span className="en">{p.nameEn}</span>
        </h1>
        <p className="d-cover-title">
          {p.title}
          <span>경력 {exp.label}</span>
        </p>
        <p className="d-cover-lead">{p.summary[0]}</p>
        <Contact />
      </div>
      <ol className="d-toc">
        {d.projects.map((pr, i) => (
          <li key={pr.title}>
            <span className="d-toc-no">{pad(i + 1)}</span>
            <span className="d-toc-title">{pr.title}</span>
            <span className="d-toc-period">{pr.period}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ProfileSlide() {
  return (
    <>
      <header className="d-head">
        <h2>소개</h2>
      </header>
      <div className="d-profile">
        <div className="d-prose">
          {d.personal.summary.map((s, i) => (
            <p key={i}>{s}</p>
          ))}
        </div>
        <div className="d-side">
          <section>
            <h3>경력</h3>
            {d.experiences.map((e) => (
              <div className="d-entry" key={e.company}>
                <div className="d-row">
                  <b>{e.company}</b>
                  <span className="d-period">{e.period}</span>
                </div>
                <p>
                  {e.position} · {e.department}
                </p>
              </div>
            ))}
          </section>
          <section>
            <h3>활용 기술</h3>
            <dl className="d-skills">
              {d.skillCategories.map((c) => (
                <div key={c.category}>
                  <dt>{c.category}</dt>
                  <dd>{c.skills.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h3>학력 · 자격</h3>
            {d.academicBackground.slice(0, 1).map((a) => (
              <div className="d-entry" key={a.title}>
                <div className="d-row">
                  <b>{a.title}</b>
                  <span className="d-period">{a.period}</span>
                </div>
                <p>{a.subtitle}</p>
              </div>
            ))}
            <p className="d-certs">
              {d.certificates.map((c) => c.title).join(" · ")}
            </p>
          </section>
        </div>
      </div>
    </>
  );
}

function OverviewSlide({ project, no }: { project: Project; no: number }) {
  const first = shotsOf(project)[0];
  return (
    <>
      <header className="d-head">
        <p className="d-meta">
          <span className="d-no">{pad(no)}</span>
          {project.org && <span>{project.org}</span>}
          <span>{project.period}</span>
        </p>
        <h2>{project.title}</h2>
      </header>
      <div className={`d-overview ${first ? "" : "is-text"}`}>
        <div className="d-overview-text">
          <p className="d-summary">{project.summary}</p>
          <ul className="d-points">
            {project.highlights.map((h, i) => (
              <Highlight key={i} text={h} />
            ))}
          </ul>
          <p className="d-tags">{project.technologies.join(" · ")}</p>
        </div>
        {first && (
          <div className="d-overview-media">
            <Shot shot={first} alt={`${project.title} 대표 이미지`} />
            {first.caption && <p className="d-cap">{first.caption}</p>}
          </div>
        )}
      </div>
    </>
  );
}

function BriefSlide({ items }: { items: { project: Project; no: number }[] }) {
  return (
    <div className="d-brief">
      {items.map(({ project, no }) => (
        <article className="d-brief-item" key={project.title}>
          <header className="d-head">
            <p className="d-meta">
              <span className="d-no">{pad(no)}</span>
              {project.org && <span>{project.org}</span>}
              <span>{project.period}</span>
            </p>
            <h2>{project.title}</h2>
          </header>
          <p className="d-summary">{project.summary}</p>
          <ul className="d-points">
            {project.highlights.map((h, i) => (
              <Highlight key={i} text={h} />
            ))}
          </ul>
          <p className="d-tags">{project.technologies.join(" · ")}</p>
        </article>
      ))}
    </div>
  );
}

function ShotSlide({
  project,
  no,
  shot,
  at,
}: {
  project: Project;
  no: number;
  shot: DeckShot;
  at: number;
}) {
  const total = shotsOf(project).length;
  return (
    <>
      <header className="d-head is-compact">
        <p className="d-meta">
          <span className="d-no">{pad(no)}</span>
          <span>{project.title}</span>
          <span>
            이미지 {at} / {total}
          </span>
        </p>
        {shot.caption && <h2 className="d-shot-title">{shot.caption}</h2>}
      </header>
      <div className="d-full">
        <Shot shot={shot} alt={`${project.title} 이미지 ${at}`} />
      </div>
    </>
  );
}

export function PortfolioDeck() {
  const slides = buildSlides();
  return (
    <div className="deck">
      {slides.map((s, i) => (
        <section
          key={i}
          className={`slide ${s.kind === "cover" ? "is-cover" : ""}`}
        >
          {s.kind === "cover" && <CoverSlide />}
          {s.kind === "profile" && <ProfileSlide />}
          {s.kind === "overview" && (
            <OverviewSlide project={s.project} no={s.no} />
          )}
          {s.kind === "brief" && <BriefSlide items={s.items} />}
          {s.kind === "shot" && (
            <ShotSlide project={s.project} no={s.no} shot={s.shot} at={s.at} />
          )}
          {s.kind !== "cover" && (
            <footer className="d-foot">
              <span>
                {d.personal.name} · {d.personal.title}
              </span>
              <span>
                {pad(i + 1)} / {pad(slides.length)}
              </span>
            </footer>
          )}
        </section>
      ))}
    </div>
  );
}

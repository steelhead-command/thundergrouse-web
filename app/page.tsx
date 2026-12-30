import type { ReactNode } from "react";
import Image, { getImageProps, type StaticImageData } from "next/image";
import {
  projectRaven,
  forestFloor,
  fungiForage,
  mastersThesis,
  products,
  rootTipColour,
  studio,
  waterflow,
  work,
} from "./_home/content";
import { AppShelf, FlowingCurrent } from "./_home/effects";
import s from "./_home/home.module.css";
import { AppTile, Entry, ExternalIcon, ExternalLink, Status, type EntryData } from "./_home/parts";
import { LoopVideo } from "./_home/loop-video";
import type { ShelfItem } from "./_home/scenes";
import { fungiSkills } from "./_home/skills";

type Product = (typeof products)[number];

const kinds = [
  { key: "utility", group: "Utilities" },
  { key: "game", group: "Games" },
] as const;

// Map each product in content.ts onto the shared entry anatomy.
function entryFor(p: Product): EntryData {
  if (p.kind === "utility") {
    return {
      id: "waterflow",
      name: p.name,
      status: p.status,
      live: true,
      tile: { type: "image", src: p.icon.src, alt: p.icon.alt },
      summary: p.summary,
      detail: p.detail,
      facts: p.facts,
      primary: p.links.appStore,
      secondary: [p.links.support, p.links.privacy],
    };
  }
  return {
    id: "fungi-forage",
    name: p.name,
    status: p.status,
    live: false,
    tone: "warm",
    tile: { type: "image", src: p.icon.src, alt: p.icon.alt },
    summary: p.summary,
    detail: p.detail,
    facts: p.facts,
    primary: p.demo,
  };
}

// One floating 3D tile per product, in the same order as the shelf's links.
const shelf: ShelfItem[] = products.map((p) => {
  const { tile } = entryFor(p);
  return tile.type === "image"
    ? // width 192 asks the image optimizer for a 384px (2x) texture, not the 1024px file.
      { kind: p.kind, image: getImageProps({ src: tile.src, alt: "", width: 192 }).props.src }
    : { kind: p.kind, letter: tile.letter, color: tile.color };
});

const groups = kinds
  .map((k) => ({ ...k, items: products.filter((p) => p.kind === k.key) }))
  .filter((g) => g.items.length > 0);

type Feature = { name: string; body: string };

function FeatureList({
  items,
  className,
}: {
  items: readonly Feature[];
  className?: (f: Feature) => string;
}) {
  return (
    <ul className={s.featureGrid}>
      {items.map((f) => (
        <li key={f.name} className={`${s.feature} ${className ? className(f) : ""}`}>
          <strong className={s.featureName}>{f.name}</strong>
          <p className={s.featureBody}>{f.body}</p>
        </li>
      ))}
    </ul>
  );
}

// Station Detail has a light and a dark screenshot; each shows in its own mode, so five show at a time.
const shotTheme = (key: string) =>
  key === "detail" ? s.lightOnly : key === "detailDark" ? s.darkOnly : "";

type Showcase = {
  name: string;
  screenshots: readonly { key: string; src: StaticImageData; caption: string; alt: string }[];
  /* "wide" is for Mac windows, "phone" for upright pictures. */
  shotShape?: "phone" | "wide";
  film?: { id?: string; src: string; poster: string; width: number; height: number; caption: string };
  features?: readonly Feature[];
  keyFeatures?: readonly string[];
  wideFeatures?: readonly string[];
  smallPrint?: readonly string[];
};

// Pictures, features and small print: the same block under every entry.
// Desktop leads with four features, phone with two; the rest sit in a native
// disclosure (no JavaScript). "wide" features move into the disclosure on phone.
function Extras({
  item: p,
  heading = "Screenshots",
  children,
}: {
  item: Showcase;
  heading?: string;
  children?: ReactNode;
}) {
  const features = p.features ?? [];
  const keyNames = p.keyFeatures ?? [];
  const wideNames = p.wideFeatures ?? [];
  const byName = (names: readonly string[]) =>
    names.flatMap((n) => features.filter((f) => f.name === n));
  const keyFeatures = byName(keyNames);
  const moreFeatures = features.filter((f) => !keyNames.includes(f.name));
  const wide = p.shotShape === "wide";
  return (
    <>
      <div className={s.block}>
        <div className={s.blockHead}>
          <h5 className={s.h5}>{heading}</h5>
          <span className={s.swipeHint} aria-hidden="true">
            Swipe for more
          </span>
        </div>
        <ul
          className={`${s.shots} ${wide ? s.shotsWide : ""}`}
          tabIndex={0}
          aria-label={`${p.name}: ${heading.toLowerCase()}`}
        >
          {p.film ? (
            <li id={p.film.id} className={`${s.shot} ${s.filmShot}`}>
              <figure>
                {/* Silent, and nothing downloads until someone presses play. */}
                <video
                  className={s.shotImg}
                  src={p.film.src}
                  poster={p.film.poster}
                  width={p.film.width}
                  height={p.film.height}
                  style={{ aspectRatio: `${p.film.width} / ${p.film.height}` }}
                  controls
                  playsInline
                  muted
                  preload="none"
                  aria-label={`${p.name}: ${p.film.caption}`}
                />
                <figcaption className={s.shotCaption}>{p.film.caption}</figcaption>
              </figure>
            </li>
          ) : null}
          {p.screenshots.map((shot) => (
            <li key={shot.key} className={`${s.shot} ${shotTheme(shot.key)}`}>
              <figure>
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  className={s.shotImg}
                  sizes={
                    wide
                      ? "(min-width: 1184px) 510px, (min-width: 1024px) 43vw, 300px"
                      : "(min-width: 1184px) 200px, (min-width: 1024px) 18vw, 196px"
                  }
                />
                <figcaption className={s.shotCaption}>{shot.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      {features.length > 0 ? (
        <div className={s.block}>
          <div className={s.blockHead}>
            <h5 className={s.h5}>Features</h5>
          </div>
          <FeatureList
            items={keyFeatures}
            className={(f) => (wideNames.includes(f.name) ? s.wideOnly : "")}
          />
          <details className={s.more}>
            <summary className={s.moreSummary}>
              <span>More features</span>
              <svg
                className={s.moreChevron}
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M2.5 4.5 6 8l3.5-3.5" />
              </svg>
            </summary>
            <div className={s.moreBody}>
              <FeatureList
                items={[...byName(wideNames), ...moreFeatures]}
                className={(f) => (wideNames.includes(f.name) ? s.narrowOnly : "")}
              />
            </div>
          </details>
        </div>
      ) : null}

      {children}

      {p.smallPrint ? (
        <div className={s.smallPrint}>
          {p.smallPrint.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      ) : null}
    </>
  );
}

// The work beyond the apps, in the order it is shown.
const workGroups = [
  { key: "tools", group: "Research tools", items: [rootTipColour, mastersThesis] },
  { key: "film", group: "Film", items: [forestFloor] },
];

// Every skill made for the game, folded away until someone opens it.
function SkillShelf() {
  const count = fungiSkills.groups.reduce((n, g) => n + g.skills.length, 0);
  return (
    <details id="fungi-forage-skills" className={`${s.more} ${s.skills}`}>
      <summary className={s.skillsSummary}>
        <span className={s.skillsTitle}>{fungiSkills.title}</span>
        <span className={s.skillsCount}>{count} to use</span>
        <svg
          className={s.moreChevron}
          width="14"
          height="14"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </summary>
      <div className={s.skillsBody}>
        <p className={s.detail}>{fungiSkills.lede}</p>
        <p className={s.skillsLinks}>
          <ExternalLink href={fungiSkills.repo.href} className={s.link}>
            {fungiSkills.repo.label}
            <ExternalIcon size={10} />
          </ExternalLink>
          <a href={fungiSkills.zip.href} className={s.link}>
            {fungiSkills.zip.label}
          </a>
        </p>
        {fungiSkills.groups.map((g) => (
          <section key={g.name} className={s.skillsGroup} aria-label={g.name}>
            <h6 className={s.h5}>{g.name}</h6>
            <ul className={s.skillsList}>
              {g.skills.map((k) => (
                <li key={k.id}>
                  <p className={s.skillsName}>
                    <ExternalLink href={fungiSkills.hrefFor(k.id)} className={s.link}>
                      {k.id}
                      <ExternalIcon size={10} />
                    </ExternalLink>
                    {"note" in k && k.note ? <span className={s.skillsNote}>{k.note}</span> : null}
                  </p>
                  <p className={s.detail}>{k.body}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </details>
  );
}

function GroupHead({ id, children }: { id: string; children: string }) {
  return (
    <div className={s.groupHead}>
      <h3 id={id} className={s.h3}>
        {children}
      </h3>
      <span className={s.groupRule} aria-hidden="true" />
    </div>
  );
}

export default function Home() {
  return (
    <div className={s.page} id="top">
      <div className={s.washes} aria-hidden="true">
        <span className={`${s.wash} ${s.washA}`} />
        <span className={`${s.wash} ${s.washB}`} />
        <span className={`${s.wash} ${s.washC}`} />
      </div>

      <header className={s.masthead}>
        <div className={s.container}>
          <div className={s.mastheadInner}>
            <a href="#top" className={s.wordmark}>
              {studio.name}
            </a>
            <nav aria-label="Sections">
              <ul className={s.navList}>
                <li>
                  <a href="#apps" className={s.navLink}>
                    Apps
                  </a>
                </li>
                <li>
                  <a href="#work" className={s.navLink}>
                    Work
                  </a>
                </li>
                <li>
                  <a href="#about" className={s.navLink}>
                    About
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main className={s.layer}>
        {/* Hero: tagline and intro */}
        <section className={s.hero} aria-labelledby="hero-title">
          <FlowingCurrent />
          <div className={`${s.container} ${s.heroGrid}`}>
            <p className={s.eyebrow}>
              <span>{studio.legalName}</span>
              <span className={s.eyebrowSep} aria-hidden="true" />
              <span>{studio.location}</span>
            </p>
            <h1 id="hero-title" className={s.h1}>
              {studio.tagline}
            </h1>
            <p className={s.intro}>{studio.intro}</p>
          </div>
        </section>

        {/* Catalogue */}
        <section id="apps" className={`${s.section} ${s.sectionTight} ${s.sectionFlushEnd}`} aria-labelledby="apps-title">
          <div className={`${s.container} ${s.layer}`}>
            <div className={s.sectionHead}>
              <h2 id="apps-title" className={s.h2}>
                Apps
              </h2>
            </div>

            {/* App shelf: a link to each entry below. Flat icons hold the 3D tiles' place
                until they are drawn, and stay where there is no WebGL. */}
            <div className={s.shelf}>
              <AppShelf items={shelf} />
              <ul className={s.shelfLinks}>
                {products.map(entryFor).map((e) => (
                  <li key={e.id}>
                    <a href={`#${e.id}`} className={s.shelfLink}>
                      {/* The name follows in the link, so the icon needs no alt text. */}
                      <AppTile
                        tile={e.tile.type === "image" ? { ...e.tile, alt: "" } : e.tile}
                        sizes="(min-width: 1024px) 162px, 116px"
                      />
                      {e.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {groups.map((g) => (
              <section
                key={g.key}
                className={`${s.group} ${g.key === "game" ? s.warm : ""}`}
                aria-labelledby={`group-${g.key}`}
              >
                <GroupHead id={`group-${g.key}`}>{g.group}</GroupHead>
                <ul className={s.entryList}>
                  {g.items.map((p, i) => {
                    const e = entryFor(p);
                    return (
                      <li key={e.id}>
                        <Entry entry={e} priority={g.key === "utility" && i === 0}>
                          <Extras item={{ ...p, name: p.shortName }}>
                            {p.kind === "game" ? <SkillShelf /> : null}
                          </Extras>
                        </Entry>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </section>

        {/* Portfolio: science, film and sound */}
        <section id="work" className={s.section} aria-labelledby="work-title">
          <div className={`${s.container} ${s.layer}`}>
            <div className={s.sectionHead}>
              <div>
                <h2 id="work-title" className={s.h2}>
                  {work.heading}
                </h2>
                <p className={s.sectionLede}>{work.lede}</p>
              </div>
            </div>

            {workGroups.map((g) => (
              <section key={g.key} className={s.group} aria-labelledby={`group-${g.key}`}>
                <GroupHead id={`group-${g.key}`}>{g.group}</GroupHead>
                <ul className={s.entryList}>
                  {g.items.map((w) => (
                    <li key={w.id}>
                      <Entry entry={{ ...w, live: true }}>
                        <Extras item={w} heading={g.key === "film" ? "Film and stills" : "Screenshots"} />
                      </Entry>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <section className={s.group} aria-labelledby="group-sound">
              <GroupHead id="group-sound">Sound</GroupHead>
              <article
                id={projectRaven.id}
                className={`${s.card} ${s.ravenCard}`}
                aria-labelledby={`${projectRaven.id}-name`}
              >
                <figure className={s.ravenFigure}>
                  <LoopVideo
                    src={projectRaven.film.src}
                    poster={projectRaven.film.poster}
                    width={projectRaven.film.width}
                    height={projectRaven.film.height}
                    label={projectRaven.film.label}
                    className={s.ravenVideo}
                  />
                  <figcaption className={s.shotCaption}>{projectRaven.film.caption}</figcaption>
                </figure>
                <div className={s.ravenText}>
                  <h4 id={`${projectRaven.id}-name`} className={s.h4}>
                    {projectRaven.name}
                  </h4>
                  <p className={s.entryStatus}>
                    <Status live>{projectRaven.status}</Status>
                  </p>
                  <p className={s.ravenSummary}>{projectRaven.summary}</p>
                  {projectRaven.parts.map((part) => (
                    <div key={part.name} className={s.ravenPart}>
                      <h5 className={s.h5}>{part.name}</h5>
                      <p className={s.detail}>{part.body}</p>
                    </div>
                  ))}
                </div>
              </article>
            </section>
          </div>
        </section>

        {/* About Us */}
        <section id="about" className={s.section} aria-labelledby="about-title">
          <div className={s.washes} aria-hidden="true">
            <span className={`${s.wash} ${s.washD}`} />
            <span className={`${s.wash} ${s.washE}`} />
          </div>
          <div className={`${s.container} ${s.layer}`}>
            <div className={s.sectionHead}>
              <h2 id="about-title" className={s.h2}>
                {studio.about.heading}
              </h2>
            </div>
            <div className={s.note}>
              <div className={s.noteCol}>
                <h3 className={s.noteHeading}>{studio.about.who.heading}</h3>
                <p className={s.noteBody}>{studio.about.who.body}</p>
              </div>
              <div className={s.noteCol}>
                <h3 className={s.noteHeading}>{studio.about.philosophy.heading}</h3>
                <p className={s.noteBody}>{studio.about.philosophy.body}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Open Source */}
        <section
          id="open-source"
          className={`${s.section} ${s.sectionTight}`}
          aria-labelledby="open-source-title"
        >
          <div className={`${s.container} ${s.layer}`}>
            <div className={s.sectionHead}>
              <div>
                <h2 id="open-source-title" className={s.h2}>
                  {studio.openSource.heading}
                </h2>
                <p className={s.sectionLede}>{studio.openSource.body}</p>
              </div>
            </div>
            <ul className={s.repoGrid}>
              {studio.openSource.links.map((l) => (
                <li key={l.href}>
                  <ExternalLink href={l.href} className={`${s.card} ${s.repoCard}`}>
                    <span className={s.repoText}>
                      <span className={s.repoHost}>GitHub</span>
                      <span className={s.repoHandle}>{l.label}</span>
                    </span>
                    <span className={s.repoGo} aria-hidden="true">
                      <ExternalIcon size={13} />
                    </span>
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.container}>
          <div className={s.footerInner}>
            <div className={s.footerGrid}>
              <div className={s.footerBrand}>
                <p className={s.footerName}>{studio.legalName}</p>
                <p className={s.footerPlace}>{studio.location}</p>
              </div>
              <div>
                <p className={`${s.label} ${s.footerLabel}`}>{waterflow.shortName}</p>
                <ul className={s.footerLinks}>
                  <li>
                    <ExternalLink href={waterflow.links.appStore.href} className={s.link}>
                      App Store
                    </ExternalLink>
                  </li>
                  <li>
                    <ExternalLink href={waterflow.links.support.href} className={s.link}>
                      {waterflow.links.support.label}
                    </ExternalLink>
                  </li>
                  <li>
                    <ExternalLink href={waterflow.links.privacy.href} className={s.link}>
                      {waterflow.links.privacy.label}
                    </ExternalLink>
                  </li>
                </ul>
              </div>
              <div>
                <p className={`${s.label} ${s.footerLabel}`}>{fungiForage.name}</p>
                <ul className={s.footerLinks}>
                  <li>
                    <a href="#fungi-forage" className={s.link}>
                      About the game
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <p className={s.copyright}>{studio.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

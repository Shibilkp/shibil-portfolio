import Image from "next/image";
import { apps, education, job, marquee, me, release, siteUrl, skills } from "@/data/site";
import Header from "@/components/Header";
import Hero3D from "@/components/Hero3D";
import Experience from "@/components/Experience";
import Reveal from "@/components/Reveal";
import Work from "@/components/Work";
import ReleaseTrack from "@/components/ReleaseTrack";
import Game from "@/components/Game";
import Contact from "@/components/Contact";

const preview = process.env.STATIC_PREVIEW === "1";

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: me.name,
    jobTitle: me.role,
    url: siteUrl,
    email: `mailto:${me.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Calicut", addressRegion: "Kerala", addressCountry: "IN" },
    worksFor: { "@type": "Organization", name: job.company },
    sameAs: [me.linkedin, me.github],
  };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <Reveal />
      <main id="main">
        <section className="hero wrap" id="top">
          <div className="hero-copy">
            <p className="status-pill"><i aria-hidden="true" />{me.role} at {job.company}</p>
            <h1>
              <span className="line"><span>I build</span></span>{" "}
              <span className="line"><span>mobile apps</span></span>{" "}
              <span className="line"><em>and ship them.</em></span>
            </h1>
            <p className="lead"><b>Hi, I&apos;m {me.name}</b>, {me.intro.replace("I'm a", "a")}</p>
            <div className="actions">
              <a className="button solid" href="#work">See my work</a>
              {preview
                ? <a className="button" href="#contact">Get in touch</a>
                : <a className="button" href={me.cv} download>Download CV</a>}
            </div>
          </div>
          <Hero3D names={apps.map((a) => a.name)} />
        </section>

        <div className="marquee" role="img" aria-label={`Works with ${marquee.join(", ")}`}>
          <div aria-hidden="true">
            {[0, 1].map((n) => <ul key={n}>{marquee.map((m) => <li key={m}>{m}</li>)}</ul>)}
          </div>
        </div>

        <Work apps={apps} />

        <section className="about" id="about">
          <div className="wrap block about-grid">
            <div className="portrait" data-reveal="pop">
              <Image
                src="/shibil-kp.webp"
                alt="Shibil KP outdoors in a black T-shirt, in front of a yellow building with blue shutters"
                width={952}
                height={1190}
                sizes="(max-width: 900px) 80vw, 440px"
              />
              <p className="float one"><b><Experience /></b> at {job.company}</p>
              <p className="float two"><b>{apps.length} apps</b> on the App Store</p>
            </div>
            <div>
              <h2 data-reveal>Real apps, <em>real users.</em></h2>
              <p className="big" data-reveal>
                I work at {job.company} in {job.place}. Most days I am in an existing codebase, adding features,
                fixing what broke in production and getting the next version out.
              </p>
              <ul className="points" data-reveal>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <div className="facts" data-reveal>
                <div><h3>{job.company}</h3><p>{job.title}<br />{job.dates}</p></div>
                <div><h3>{education.title}</h3><p>{education.place}, {education.detail}<br />{education.dates}</p></div>
              </div>
            </div>
          </div>
        </section>

        <ReleaseTrack steps={release} />

        <section className="wrap block" id="skills">
          <h2 data-reveal>What I <em>work with.</em></h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group} data-reveal>
                <dt>{s.group}</dt>
                <dd><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </section>

        <Game />
        <Contact />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </>
  );
}

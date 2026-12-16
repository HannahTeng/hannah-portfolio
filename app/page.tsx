import Image from 'next/image'
import ContactForm from '@/components/ContactForm'
import { EnvelopeSimple, GithubLogo, LinkedinLogo, XLogo } from '@phosphor-icons/react/dist/ssr'
import { certificates, roles, skills, type Skill } from '@/lib/content'

const EMAIL = 'hannahteng777@gmail.com'
const GITHUB = 'https://github.com/HannahTeng'
const LINKEDIN = 'https://www.linkedin.com/in/hannah-teng-4a202a355'

const X = 'https://x.com/HannahTeng_'

const social = [
  { name: 'LinkedIn', href: LINKEDIN, Icon: LinkedinLogo },
  { name: 'X', href: X, Icon: XLogo },
  { name: 'GitHub', href: GITHUB, Icon: GithubLogo },
  { name: 'Email', href: `mailto:${EMAIL}`, Icon: EnvelopeSimple },
]

const external = { target: '_blank', rel: 'noopener noreferrer' }

function Thing({ s, sizes }: { s: Skill; sizes: string }) {
  return <Image src={s.img} width={s.w} height={s.h} alt="" sizes={sizes} />
}

function SkillCopy({ s }: { s: Skill }) {
  return (
    <div className="copy">
      <h3>{s.name}</h3>
      <p className="line">{s.line}</p>
      {s.examples.map((e) => (
        <div className="example" key={e.title}>
          <h4>{e.title}</h4>
          <p>
            {e.text}
            {e.href && <> <a href={e.href} {...external}>{e.link}</a></>}
          </p>
        </div>
      ))}
    </div>
  )
}

export default function Home() {
  const leads = skills.slice(0, 2)
  const rest = skills.slice(2)
  return (
    <>
      <a className="skip" href="#skills">Skip to skills</a>
      <header className="hero" id="top">
        <nav className="nav" aria-label="Main">
          <a href="#skills">Skills</a>
          <a href="#work">Experience</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>
        <h1>Hannah <span>Teng</span></h1>
        <div className="stage">
          <ul className="things" aria-label="Skills">
            {skills.map((s, i) => (
              <li key={s.id} className={`thing t${i}`}>
                <a href={`#${s.id}`}>
                  <Thing s={s} sizes="(max-width: 760px) 27vw, 14vw" />
                  <span>{s.name}</span>
                </a>
              </li>
            ))}
          </ul>
          <Image className="me" src="/hannah.webp" width={1144} height={1812} alt="Hannah Teng, smiling, in a black sleeveless dress" priority sizes="(max-width: 760px) 60vw, 32vw" />
        </div>
        <div className="intro">
          <p>I build AI agents, make sense of data, and help new products grow.</p>
          <div className="cta">
            <a className="btn" href="#contact">Contact me</a>
            <a className="btn quiet" href="#skills">See my work</a>
          </div>
        </div>
        <ul className="social" aria-label="Find me online">
          {social.map(({ name, href, Icon }) => (
            <li key={name}>
              <a href={href} aria-label={name} title={name} {...(href.startsWith('http') ? external : {})}>
                <Icon size={24} weight="bold" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </header>

      <main>
        <section id="skills" className="projects">
          <h2>What I do</h2>
          {leads.map((s, i) => (
            <article className={i % 2 ? 'lead flip' : 'lead'} id={s.id} key={s.id}>
              <div className="art"><Thing s={s} sizes="(max-width: 760px) 72vw, 42vw" /></div>
              <SkillCopy s={s} />
            </article>
          ))}
          <div className="rest">
            {rest.map((s) => (
              <article key={s.id} id={s.id}>
                <div className="art"><Thing s={s} sizes="(max-width: 760px) 50vw, 20vw" /></div>
                <SkillCopy s={s} />
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="work">
          <h2>Where I work</h2>
          <div className="now">
            {roles.now.map((r) => (
              <article key={r.org}>
                <h3>{r.org}</h3>
                <p className="role">{r.role}<br />{r.when}</p>
                <p>{r.text}</p>
              </article>
            ))}
          </div>
          <h3 className="before-title">Before that</h3>
          <div className="before">
            {roles.before.map((r) => (
              <article key={r.org}>
                <h4>{r.org}</h4>
                <p className="role">{r.role}<br />{r.when}</p>
                <p>{r.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="certificates" className="certs">
          <h2>Certificates</h2>
          <ul>
            {certificates.map((c) => (
              <li key={c.name}>
                <h3>{c.name}</h3>
                <p>{c.issuer}{c.href && <> <a href={c.href} {...external}>Verify</a></>}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="about">
          <p className="say">
            I studied statistics and business before I built software. So I start with how the work gets done, put the rules in code, and <em>keep a person in charge</em> of the decisions that matter.
          </p>
          <dl>
            <div>
              <dt>Education</dt>
              <dd><strong>UCLA</strong>, MS Data Science in Health, GPA 3.83, graduating June 2027</dd>
              <dd><strong>University of Nottingham</strong>, BSc International Business &amp; Economics / Statistics, Data Scholarship (top 1%)</dd>
            </div>
            <div>
              <dt>What I use</dt>
              <dd>Python, SQL, TypeScript, R</dd>
              <dd>LangGraph, Claude API, RAG, LLM evals</dd>
              <dd>Postgres, DuckDB, Playwright, Docker</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>Mandarin (native), English (fluent)</dd>
            </div>
          </dl>
        </section>

        <section id="contact" className="contact">
          <div>
            <h2>What does your team still do by hand?</h2>
            <p>I’m available part-time from January 2027 and full-time from June 2027.</p>
            <ul className="links">
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href={LINKEDIN} {...external}>LinkedIn</a></li>
              <li><a href={X} {...external}>X (@HannahTeng_)</a></li>
              <li><a href={GITHUB} {...external}>GitHub</a></li>
            </ul>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer><p>© 2026 Zihan (Hannah) Teng</p><a href="#top">Back to top</a></footer>
    </>
  )
}

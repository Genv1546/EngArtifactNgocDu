import { useRef } from 'react'
import { dispatches } from '../data/dispatches'

function Compass({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 32 32">
      <path
        fill="currentColor"
        d="M16 0l2.8 13.2L32 16l-13.2 2.8L16 32l-2.8-13.2L0 16l13.2-2.8Z"
      />
      <circle cx="16" cy="16" r="1.65" fill="var(--compass-cutout, #232a1c)" />
    </svg>
  )
}

function Arrow({
  direction = 'diagonal',
}: {
  direction?: 'diagonal' | 'down' | 'up'
}) {
  const paths = {
    diagonal: 'M5 15 15 5M6 5h9v9',
    down: 'M10 3v14m-5-5 5 5 5-5',
    up: 'M10 17V3m-5 5 5-5 5 5',
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[direction]} />
    </svg>
  )
}

function imageUrl(path: string, width: number) {
  return `/.netlify/images?url=${encodeURIComponent(path)}&w=${width}&fm=webp`
}

function Dispatch({ story }: { story: (typeof dispatches)[number] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = `story-${story.id}`

  return (
    <article className="dispatch">
      <div className="dispatch-card">
        <div className="dispatch-photo">
          <img
            src={imageUrl(story.image, 960)}
            srcSet={`${imageUrl(story.image, 640)} 640w, ${imageUrl(story.image, 960)} 960w, ${imageUrl(story.image, 1280)} 1280w`}
            sizes="(max-width: 680px) 90vw, (max-width: 1250px) 52vw, 690px"
            alt={story.alt}
            loading="lazy"
            width="1200"
            height="900"
          />
          <span className="photo-index">FIELD NOTE {story.number}</span>
        </div>
        <div className="dispatch-copy">
          <div>
            <p className="eyebrow">{story.category}</p>
            <h3>{story.title}</h3>
            <p>{story.description}</p>
          </div>
          <button
            className="dispatch-arrow"
            type="button"
            onClick={() => dialog.current?.showModal()}
            aria-haspopup="dialog"
            aria-label={`Read ${story.title}`}
          >
            <Arrow />
          </button>
        </div>
      </div>
      <dialog ref={dialog} className="story-dialog" aria-labelledby={titleId}>
        <form method="dialog">
          <button
            type="submit"
            className="dialog-close"
            aria-label="Close story"
          >
            ×
          </button>
        </form>
        <p className="eyebrow">
          Field note {story.number} / {story.category}
        </p>
        <h2 id={titleId}>{story.title}</h2>
        {story.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </dialog>
    </article>
  )
}

export function FieldHome() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-heading">
          <img
            className="hero-photo"
            src={imageUrl('/img/highlands.jpg', 1920)}
            srcSet={`${imageUrl('/img/highlands.jpg', 900)} 900w, ${imageUrl('/img/highlands.jpg', 1440)} 1440w, ${imageUrl('/img/highlands.jpg', 1920)} 1920w, ${imageUrl('/img/highlands.jpg', 2560)} 2560w`}
            sizes="100vw"
            alt=""
            fetchPriority="high"
            width="1920"
            height="1080"
          />
          <header className="site-header">
            <div className="frame header-content">
              <a href="#top" className="wordmark">
                <Compass />{' '}
                <span>
                  Far <em>&amp;</em> Field
                </span>
              </a>
              <nav aria-label="Main navigation">
                <a href="#journal">The Journal</a>
                <a href="#about">About</a>
              </nav>
              <a className="header-cta" href="#journal">
                Explore <Arrow />
              </a>
            </div>
          </header>
          <div className="frame hero-content">
            <p className="eyebrow hero-kicker">
              <span /> AN INDEPENDENT FIELD JOURNAL
            </p>
            <h1 id="hero-heading">
              Go where
              <br />
              <em>it’s quiet.</em>
            </h1>
            <p className="hero-intro">
              Stories from wild places, for people who
              <br className="wide-break" /> like to take the long way.
            </p>
            <a className="button" href="#journal">
              Into the journal <Arrow direction="down" />
            </a>
          </div>
          <div className="frame hero-caption">
            <span>
              VOL. 01 <span className="caption-divider" /> THE SLOW OUTDOORS
            </span>
            <span>FIG. 01 / THE HIGHLANDS</span>
          </div>
        </section>
        <div className="field-strip" aria-hidden="true">
          <span>THE SLOW OUTDOORS</span>
          <Compass />
          <span>WILD PLACES</span>
          <Compass />
          <span>FIELD NOTES</span>
          <Compass />
          <span>NO HURRY</span>
        </div>
        <section
          className="journal frame"
          id="journal"
          aria-labelledby="journal-heading"
        >
          <p className="eyebrow section-kicker">
            <span /> THE JOURNAL / 01
          </p>
          <div className="journal-heading">
            <h2 id="journal-heading">
              Notes from <em>outside.</em>
            </h2>
            <p>Small stories from days spent off the clock and on the trail.</p>
          </div>
          <div className="dispatch-grid">
            {dispatches.map((story) => (
              <Dispatch key={story.id} story={story} />
            ))}
          </div>
        </section>
        <section className="about" id="about" aria-labelledby="about-heading">
          <div className="frame about-content">
            <div>
              <p className="eyebrow">A NOTE FROM FAR &amp; FIELD</p>
              <h2 id="about-heading">
                Less rush.
                <br />
                <em>More looking.</em>
              </h2>
              <p>
                Far &amp; Field is a journal for unhurried time outside. It’s
                about the things you notice when you stop trying to get
                somewhere: light on wet stone, the smell of pine after rain, or
                the first quiet minute after the road disappears.
              </p>
              <a className="text-link" href="#journal">
                Read the field notes <Arrow />
              </a>
            </div>
            <div className="about-mark" aria-hidden="true">
              <Compass />
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="frame footer-content">
          <a className="wordmark" href="#top">
            <Compass />{' '}
            <span>
              Far <em>&amp;</em> Field
            </span>
          </a>
          <p className="eyebrow">TAKE THE LONG WAY.</p>
          <a className="text-link" href="#top">
            Back to top <Arrow direction="up" />
          </a>
        </div>
      </footer>
    </>
  )
}

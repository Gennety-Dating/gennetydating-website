import Image from "next/image";
import { DeckShell } from "@/components/deck/deck-shell";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Heading, ScriptHighlight } from "@/components/ui/typography";
import { DeckViewer } from "@/components/deck/deck-viewer";
import { WalkthroughVideo } from "@/components/deck/walkthrough-video";
import { APP_SCREENS, COMPETITORS, DECK_PDF, FOUNDER, ROUND } from "@/lib/deck-content";
import styles from "@/components/deck/deck.module.css";

export default function DeckPage() {
  const mail = `mailto:${FOUNDER.email}?subject=${encodeURIComponent("Gennety — pre-seed")}`;

  return (
    <DeckShell>
      <Navbar
        actions={
          <>
            <Button
              href={DECK_PDF}
              download
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
              data-track="download:topbar"
              data-event="download"
            >
              Download PDF
            </Button>
            <Button href={mail} variant="solid" size="sm" data-track="email:topbar">
              Email Gleb
            </Button>
          </>
        }
      />

      <main id="main-content">
        <section className={styles.hero} data-deck-section="hero" aria-labelledby="deck-title">
          <Heading as="h1" id="deck-title">
            <span className="block text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter">
              <span className="block">Zero swiping.</span>
              <span className="block">Zero chats.</span>
            </span>
            <ScriptHighlight className="text-6xl md:text-8xl lg:text-9xl">Real dates.</ScriptHighlight>
          </Heading>
          <p className={styles.lede}>
            Gennety is a personal AI matchmaker. It gets to know you, finds one person worth meeting,
            agrees on a time and books the place. You just show up.
          </p>
          <div className={styles.heroFoot}>
            <p className={styles.round}>
              {ROUND.stage}. Raising {ROUND.target}.
            </p>
            <div className={styles.heroActions}>
              <Button href="#walkthrough" variant="solid" data-track="hero:watch">
                Watch the walkthrough
              </Button>
              <Button href="#deck" variant="ghost" data-track="hero:deck">
                Open the deck
              </Button>
            </div>
          </div>
        </section>

        <section id="walkthrough" className={styles.block} data-deck-section="video" aria-labelledby="video-title">
          <div className={styles.blockHead}>
            <Heading id="video-title">The app, start to finish</Heading>
            <p>One minute in the iOS app, from the first question to the date itself. Every screen is the real product.</p>
          </div>
          <WalkthroughVideo />
        </section>

        <section id="deck" className={styles.block} data-deck-section="deck" aria-labelledby="deck-heading">
          <DeckViewer />
        </section>

        {APP_SCREENS.length > 0 && (
          <section className={styles.block} data-deck-section="screens" aria-labelledby="screens-title">
            <div className={styles.blockHead}>
              <Heading id="screens-title">Inside the app</Heading>
              <p>One screen for each step, in the order a person goes through them.</p>
            </div>
            <ol className={styles.screens}>
              {APP_SCREENS.map((screen, index) => (
                <li key={screen.src} className={styles.screen} data-screen={screen.step}>
                  <Image
                    src={screen.src}
                    alt={screen.caption}
                    width={1206}
                    height={2622}
                    sizes="(max-width: 767px) 62vw, 240px"
                    className={styles.screenImage}
                  />
                  <p>
                    <span className={styles.stepNo}>{index + 1}</span>
                    {screen.caption}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className={`${styles.block} ${styles.roundBlock}`} data-deck-section="round" aria-labelledby="round-title">
          <div className={styles.blockHead}>
            <Heading id="round-title">The round</Heading>
            <p>
              {ROUND.stage}, {ROUND.target}. Where the money goes and what it buys in 12 months.
            </p>
          </div>
          <div className={styles.split} role="img" aria-label="Use of proceeds: 60% viral UGC and shows, 25% offline pop-ups, 15% AI and scale">
            {ROUND.proceeds.map((item) => (
              <span key={item.title} style={{ flexGrow: item.share }} className={styles.splitPart} />
            ))}
          </div>
          <div className={styles.roundGrid}>
            <ul className={styles.proceeds}>
              {ROUND.proceeds.map((item) => (
                <li key={item.title}>
                  <strong>{item.share}%</strong>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <ol className={styles.milestones}>
              {ROUND.milestones.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.block} data-deck-section="market" aria-labelledby="market-title">
          <div className={styles.blockHead}>
            <Heading id="market-title">Others building AI matchmaking</Heading>
            <p>The closest companies, and where they were covered.</p>
          </div>
          <ul className={styles.market}>
            {COMPETITORS.map((company) => (
              <li key={company.name}>
                <a href={company.url} target="_blank" rel="noopener noreferrer" data-track={`competitor:${company.name}`}>
                  {company.name}
                </a>
                <a
                  href={company.pressUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.press}
                  data-track={`press:${company.name}`}
                >
                  {company.press}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.closing} data-deck-section="contact" aria-labelledby="contact-title">
          <Heading id="contact-title" className="max-w-3xl text-4xl md:text-6xl lg:text-7xl leading-[1.1]">
            Let&apos;s bring dating back to real life.
          </Heading>
          <div className={styles.founder}>
            <p>
              {FOUNDER.name}, {FOUNDER.role}
            </p>
            <div className={styles.heroActions}>
              <Button href={mail} variant="solid" data-track="email:closing">
                {FOUNDER.email}
              </Button>
              <Button href="https://www.gennety.com" variant="ghost" data-track="website:closing">
                gennety.com
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>This page measures how long each part is viewed so we can make it better. It sets no cookies.</p>
      </footer>
    </DeckShell>
  );
}

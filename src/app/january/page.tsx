import type { Metadata } from "next";
import { DeviceFrame } from "@/components/device/DeviceFrame";
import { Atmosphere } from "@/components/motion/Atmosphere";
import { SiteHeader } from "@/components/SiteHeader";
import { SmartDownload } from "@/components/store/SmartDownload";
import { getRequestPlatform } from "@/lib/platform";
import { INSTAGRAM_URL, PUBLIC_SITE_URL } from "@/lib/site";
import styles from "./january.module.css";

const title = "Tempered Daily is free in January";
const description =
  "For the whole of January, Tempered Daily is free. Strength and conditioning, seven sessions a week, for every account. Daily programming only.";

export const metadata: Metadata = {
  title: `${title} | Tempered Strength`,
  description,
  alternates: { canonical: "/january" },
  openGraph: {
    type: "website",
    url: new URL("/january", PUBLIC_SITE_URL).toString(),
    title: `${title} | Tempered Strength`,
    description,
    siteName: "Tempered Strength",
  },
  twitter: {
    card: "summary",
    title: `${title} | Tempered Strength`,
    description,
  },
};

const included = [
  "The full Tempered Daily week, on every account",
  "RX and Scaled versions of each day",
  "A new week every Monday",
  "Strength and conditioning, with the theme changing by week",
];

const stays = [
  "Free programmes, the free workout library, and free recovery flows stay free",
  "The rest of Pro stays on Pro: extra programmes, the full workout library, unlimited swaps, premium flows, Skills and Cues",
  "Pro members already have Tempered Daily. This month opens the same week to everyone else",
];

export default async function JanuaryPage() {
  const platform = await getRequestPlatform();

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#0a0a0a] text-white">
      <Atmosphere tone="focus" />
      <div className="fixed inset-0 z-[1] bg-[linear-gradient(rgba(255,186,111,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,186,111,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      <div className={styles.page}>
        <SiteHeader className="mb-12 md:mb-16" />

        <section className={styles.hero} aria-labelledby="january-heading">
          <div>
            <p className={styles.kicker}>
              <span className={styles.kickerMark}>Free</span>
              1–31 January
            </p>
            <h1 id="january-heading" className={styles.headline}>
              Daily programming,
              <br />
              <em>on the house.</em>
            </h1>
            <p className={styles.lead}>
              January is a tight month. A lot of people start the gym in it, and
              most of them do not have a plan for the session in front of them.
              For the whole of January, Tempered Daily is free. Strength and
              conditioning, written for the week, so you know what to do when
              you get there.
            </p>
            <ul className={styles.facts}>
              <li className={styles.fact}>
                <strong>7 sessions</strong>
                <span>Train the days you can</span>
              </li>
              <li className={styles.fact}>
                <strong>RX and Scaled</strong>
                <span>Two versions of every day</span>
              </li>
              <li className={styles.fact}>
                <strong>Every Monday</strong>
                <span>A new week at 00:01</span>
              </li>
            </ul>
            <div className={styles.download}>
              <SmartDownload
                platform={platform}
                alignStart
                trust="Free to download. Tempered Daily is open all January."
              />
            </div>
          </div>
          <div className={styles.phone}>
            <DeviceFrame
              type="image"
              src="/images/tempered-daily.webp"
              alt="Tempered Daily week for The Big Three, a strength block"
              width="100%"
              glow
              shadow="deep"
            />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="why-heading">
          <p className={styles.sectionLabel}>Why January</p>
          <h2 id="why-heading" className={styles.sectionTitle}>
            A plan for the month people start.
          </h2>
          <ul className={styles.reasons}>
            <li className={styles.reason}>
              <p className={styles.reasonIndex}>01</p>
              <h3>Money is tighter.</h3>
              <p>
                Rent, Christmas, and a new year land in the same few weeks.
                Training should not wait on a subscription. This month, the
                daily programme does not.
              </p>
            </li>
            <li className={styles.reason}>
              <p className={styles.reasonIndex}>02</p>
              <h3>Starting is the hard part.</h3>
              <p>
                Walking into a gym with no session written down is how most
                Januarys stall. Each day is already programmed. You show up
                and do the work.
              </p>
            </li>
            <li className={styles.reason}>
              <p className={styles.reasonIndex}>03</p>
              <h3>Strength and conditioning.</h3>
              <p>
                Weeks change theme. Strength in one block, a metcon in the
                next, and the work in between. The aim is a fitter, stronger
                month, not a single random workout.
              </p>
            </li>
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="scope-heading">
          <p className={styles.sectionLabel}>What is free</p>
          <h2 id="scope-heading" className={styles.sectionTitle}>
            Daily programming. That is the offer.
          </h2>
          <div className={styles.split}>
            <div className={`${styles.panel} ${styles.free}`}>
              <h3>Free through January</h3>
              <p>Tempered Daily, for every account, from 1 January through 31 January.</p>
              <ul>
                {included.map((item) => (
                  <li key={item}>
                    <Tick />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${styles.panel} ${styles.held}`}>
              <h3>Stays as it is</h3>
              <p>The rest of the app does not change for the month.</p>
              <ul>
                {stays.map((item) => (
                  <li key={item}>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.close} aria-labelledby="download-heading">
          <h2 id="download-heading">Get the app. Train in January.</h2>
          <p>
            Download Tempered Strength, open Tempered Daily, and use the week.
            Pass the link on to someone who is starting, or starting again.
          </p>
          <div className={styles.download}>
            <SmartDownload
              platform={platform}
              trust="1–31 January · Tempered Daily only"
            />
          </div>
          <p className={styles.fine}>
            Questions? Message{" "}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FFBA6F] hover:underline"
            >
              @temperedstrength
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}

function Tick() {
  return (
    <svg className={styles.tick} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

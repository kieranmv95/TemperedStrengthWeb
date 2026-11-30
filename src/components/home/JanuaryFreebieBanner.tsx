import Link from "next/link";
import {
  JANUARY_FREEBIE_PATH,
  SHOW_JANUARY_FREEBIE_BANNER,
} from "@/lib/site";
import styles from "./JanuaryFreebieBanner.module.css";

export function JanuaryFreebieBanner() {
  if (!SHOW_JANUARY_FREEBIE_BANNER) return null;

  return (
    <Link href={JANUARY_FREEBIE_PATH} className={`${styles.banner} mb-10 md:mb-14`}>
      <span className={styles.stamp}>
        <span className={styles.month}>Jan</span>
        <span className={styles.range}>01–31</span>
      </span>
      <span className={styles.copy}>
        <span className={styles.title}>Tempered Daily is free all month.</span>
        <span className={styles.detail}>
          Strength and conditioning, for the days you train. Daily programming only.
        </span>
      </span>
      <span className={styles.cta}>
        The offer
        <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

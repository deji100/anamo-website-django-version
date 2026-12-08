import Image from "next/image";
import Link from "next/link";
import styles from "./subpage.module.css";

// Header for the standalone pages (About, Contact). The homepage keeps its own nav inside the hero.
const SiteHeader = () => {
  return (
    <header className={styles.header}>
      <div className={styles.header_inner}>
        <Link href="/" aria-label="Anamo home">
          <Image src={"/anamo-logo-img.webp"} alt="Anamo logo" width={150} height={20} priority />
        </Link>
        <nav className={styles.header_links} aria-label="Main">
          <Link href="/">Home</Link>
          <Link href="/why-anamo">Why Anamo</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
};

export default SiteHeader;

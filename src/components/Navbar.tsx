import Link from "next/link";

export default function Navbar() {
  return (
    <header>
      <nav aria-label="Main navigation">
        <Link href="/">Kayla Loizzo</Link>

        <div>
          <Link href="/#projects">Projects</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#skills">Skills</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </div>
      </nav>
    </header>
  );
}

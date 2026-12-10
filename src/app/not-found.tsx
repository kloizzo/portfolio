import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <section>
        <p>404 — Page Not Found</p>

        <h1>Looks like you took a wrong turn.</h1>

        <p>
          The page you are looking for may have been moved, removed, or never
          existed.
        </p>

        <Link href="/">Back to Home</Link>
        <Link href="/#projects">Explore My Projects</Link>
      </section>
    </main>
  );
}

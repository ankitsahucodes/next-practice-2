import Link from "next/link";

export const metadata = {
  title: 'Services'
}

function Services() {
  return (
    <div>
      <h1>Services Page</h1>
      <p>
        <Link href="/services/web-dev">Web Development</Link>
      </p>
      <p>
        <Link href="/services/seo">Seo</Link>
      </p>
      <p>
        <Link href="/">Home</Link>
      </p>
      <p>
        <Link href="/">App/Web Design</Link>
      </p>
    </div>
  );
}

export default Services;

import Link from "next/link";
import ComponentPage from "../_components/page";

export const metadata = {
  title: "Home",
};

export default function Home() {
  return (
    <>
      <h1>Welcome to my Home</h1>
      <ComponentPage />
      <p>
        <Link href="/about">About</Link>
      </p>
      <p>
        <Link href="/blogs">Blogs</Link>
      </p>
      <p>
        <Link href="/services">Services</Link>
      </p>
      <p>
        <Link href="/files">Files</Link>
      </p>
    </>
  );
}

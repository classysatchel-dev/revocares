import Link from "next/link";
import { Arrow } from "@/components/icons";
import { PageHero } from "@/components/ui";

export const metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <>
      <PageHero title="Page Not Found" sub="Sorry, we couldn't find the page you were looking for." />
      <section className="sec">
        <div className="container" style={{ textAlign: "center" }}>
          <Link className="btn" href="/">Back to Home <Arrow /></Link>
        </div>
      </section>
    </>
  );
}

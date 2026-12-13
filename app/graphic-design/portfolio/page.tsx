import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./portfolio.css";

const title = "Graphic Design Portfolio";
const description = "Care Optical packaging concepts by Royal Horizon Limited, from the first green glasses cases to the matching carrier bags.";
const url = "/graphic-design/portfolio";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images: ["/portfolio/care-bag.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/portfolio/care-bag.jpg"] }
};

const work = [
  ["care-bag", "Carrier bags", "Front and back of the green Care Optical bag with a white glasses logo and cord handles", 1152],
  ["care-case", "Glasses cases", "Green glasses cases with the logo and slogan on the lid and business details on the back", 1024],
  ["care-bag-study", "Bag study", "Three angles of the first green carrier bag concept", 1536],
  ["care-case-study", "Case study", "Three views of the first green glasses case concept", 1536]
] as const;

export default function Portfolio() {
  return (
    <main className="portfolio">
      <header>
        <Link href="/" aria-label="Royal Horizon home"><Image src="/rh-logo-orange-cropped.png" width={132} height={44} alt="Royal Horizon Limited" /></Link>
        <a href="/?service=design#services">← Design, print &amp; social media</a>
      </header>
      <section>
        <p className="label">Graphic design portfolio</p>
        <h1>Care Optical</h1>
        <p>One green identity across two everyday items. The white glasses mark connects the carrier bag to the case inside it.</p>
        {[0, 2].map(start => (
          <section key={start}>
            <h2>{start === 0 ? "Revised packaging concepts" : "First concepts"}</h2>
            <div className="work">
              {work.slice(start, start + 2).map(([file, name, alt, height]) => (
                <a key={file} href={'/portfolio/'+file+'.jpg'} aria-label={'Open full image of '+name}>
                  <Image src={'/portfolio/'+file+'.jpg'} alt={alt} width={1536} height={height} unoptimized loading={start ? "lazy" : "eager"} />
                  <span>{name}<span aria-hidden="true">↗</span></span>
                </a>
              ))}
            </div>
          </section>
        ))}
        <footer><Link href="/#services">All services</Link><a href="/?service=design#services">Discuss a design project ↗</a></footer>
      </section>
    </main>
  );
}

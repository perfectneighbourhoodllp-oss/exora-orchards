import Image from "next/image";
import { Reveal } from "./Reveal";

const channels: { name: string; src: string; small?: boolean }[] = [
  { name: "Blinkit", src: "/images/channels/blinkit.png" },
  { name: "Zepto", small: true, src: "/images/channels/zepto.png" },
  { name: "More", src: "/images/channels/more.png" },
  { name: "Swiggy Instamart", small: true, src: "/images/channels/instamart.jpg" },
  { name: "Country Delight", src: "/images/channels/countrydelight.jpg" },
  { name: "24 Mantra Organic", src: "/images/channels/24mantra.jpg" },
  { name: "Pure O Natural", src: "/images/channels/pureonatural.png" },
  { name: "Farmizen", src: "/images/channels/farmizen.png" },
];

/** Homepage: platforms Perfect Neighbourhood already sells fresh produce through. */
export function SalesChannels() {
  return (
    <section className="section section--cream" id="sales-channels" aria-labelledby="channels-title">
      <div className="container">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">Sales channels</span>
          <h2 id="channels-title">Sold where India <em className="accent">shops</em></h2>
          <p>Premium fresh fruit, delivered through India&apos;s leading quick-commerce and retail platforms.</p>
        </Reveal>
        <Reveal className="channels">
          <ul className="channels__grid">
            {channels.map((c) => (
              <li key={c.name} className={c.small ? "channels__item channels__item--sm" : "channels__item"}>
                <Image src={c.src} alt={c.name} width={150} height={64} unoptimized />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

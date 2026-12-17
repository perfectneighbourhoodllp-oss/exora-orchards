import { GalleryGrid } from "./GalleryGrid";
import { Reveal } from "./Reveal";

type Shot = { n: number; alt: string; wide?: boolean; mHide?: boolean };

/** Unedited phone photos from our microbiologist's own pomegranate farm. */
const shots: Shot[] = [
  { n: 48, alt: "A pomegranate flower in bloom, with ripening fruit behind it" },
  { n: 51, alt: "A pomegranate tree loaded with ripening fruit", wide: true },
  { n: 50, alt: "A ripe red pomegranate hanging from the branch" },
  { n: 62, alt: "A heavy cluster of pomegranates on a single branch" },
  { n: 53, alt: "A fruit-laden tree under its crop cover", wide: true, mHide: true },
  { n: 49, alt: "A canopy heavy with ripening pomegranates" },
  { n: 57, alt: "A branch of ripe pomegranates in the orchard", wide: true },
  { n: 65, alt: "A full-bearing tree with its crop cover tied back" },
  { n: 58, alt: "A ripening pomegranate beside the trunk of a mature tree" },
  { n: 60, alt: "A pomegranate ripening among fresh leaves", mHide: true },
  { n: 54, alt: "Two ripening pomegranates in the afternoon sun", wide: true, mHide: true },
  { n: 64, alt: "Rows of trees under protective crop covers", mHide: true },
];

/** Homepage: real produce from the farm of the microbiologist who will lead our orchard care. */
export function FarmGallery() {
  return (
    <section className="section" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">From our microbiologist&apos;s farm</span>
          <h2 id="gallery-title">Real trees, <em className="accent">real harvests</em></h2>
          <p>Unedited photos from the pomegranate farm of our microbiologist, who leads soil and plant health at Exora Orchards.</p>
        </Reveal>

        <GalleryGrid
          shots={shots.map((s) => ({ src: `/images/gallery/g${s.n}.jpg`, alt: s.alt, wide: s.wide, extra: s.mHide }))}
        />
      </div>
    </section>
  );
}

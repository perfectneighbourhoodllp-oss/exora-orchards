import { CtaBand } from "@/components/CtaBand";
import { MasterPlan } from "@/components/MasterPlan";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { planTotals } from "@/content/masterplan";
import { pageMeta } from "@/content/meta";

export const metadata = pageMeta(
  "Master Plan & Plot Availability",
  "Explore the Exora Orchards master plan at Penukonda: half-acre, 1-acre and 2-acre pomegranate plots across four blocks, with the stay cluster, children's learning centre, packhouse and farm ponds.",
  "/master-plan",
);

export default function MasterPlanPage() {
  return (
    <>
      <PageHero
        eyebrow="Master plan"
        title={<>Pick your plot. <em>See the whole farm.</em></>}
        lead={`${planTotals.plotCount} plots across four blocks, ${planTotals.plotAcres} acres under orchard, with shared amenities and farm infrastructure on common land.`}
        crumbs={[{ name: "Master plan", href: "/master-plan" }]}
        image="/images/aerial-1.jpg"
      />
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Interactive layout</span>
            <h2>One farm, four blocks, every plot on a road</h2>
            <p>Every plot is reached by a road or orchard lane and farmed to the same standard. Tap a plot for its size and access, then enquire about it directly.</p>
          </Reveal>
          <MasterPlan />
        </div>
      </section>
      <CtaBand title={<>See your plot <em>on the ground</em></>} text="On a site visit we walk you to your plot, show the survey stones and the nearest borewell, and go through the documents." />
    </>
  );
}

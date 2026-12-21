import { LeadForm } from "./LeadForm";

/** Lead card on the right of the hero; stacks under the headline on smaller screens. */
export function HeroForm() {
  return (
    <div className="hero-form" id="hero-form">
      <LeadForm source="hero" compact title="Get the price sheet & book a visit" cta="Get a call back" />
    </div>
  );
}

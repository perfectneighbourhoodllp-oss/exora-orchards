import { LeadForm } from "./LeadForm";

/** Lead card on the right of the hero; stacks under the headline on smaller screens. */
export function HeroForm() {
  return (
    <div className="hero-form" id="hero-form">
      <span className="hero-form__badge">Free weekend site visits</span>
      <LeadForm source="hero" compact title="Get the price sheet & book a visit" cta="Get a call back" />
      <ul className="hero-form__trust">
        <li>Title in your name</li>
        <li>No spam, ever</li>
        <li>Reply within hours</li>
      </ul>
    </div>
  );
}

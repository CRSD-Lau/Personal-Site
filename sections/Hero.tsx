import { ArrowRightIcon } from "@/components/Icons";
import SystemGraph from "@/components/SystemGraph";
import { currentExperience, sortedExperience } from "@/data/experience";
import { profile } from "@/data/profile";

const shortLabels: Record<string, string> = {
  "Vendor Operations": "Vendor",
  "Digital Services": "Digital",
  "Product and Regulatory": "Product",
  "Applied AI/ML Engineering": "AI/ML",
};
const splitAt = profile.heroStatement[1].lastIndexOf(" ") + 1;
const chapters = [...sortedExperience].reverse();

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="shell hero__layout">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span>{profile.roleTitle}</span>
            <span>{currentExperience.functionalArea}</span>
          </p>
          <h1 id="hero-title" className="hero__statement">
            <span className="sr-only">{profile.name}. </span>
            <span>{profile.heroStatement[0]}</span>{" "}
            <span>
              {profile.heroStatement[1].slice(0, splitAt)}
              <em>{profile.heroStatement[1].slice(splitAt)}</em>
            </span>
          </h1>
          <p className="hero__introduction">
            I started in insurance claims. Today I lead applied AI/ML projects at TD Bank Group,
            from planning to production readiness.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#experience">
              Explore my experience
            </a>
            <a className="hero__work-link" href="#works">
              View my work <ArrowRightIcon />
            </a>
          </div>
        </div>
        <SystemGraph />
      </div>
      <nav className="shell chapters" aria-label="Jump to a career chapter">
        <ol>
          {chapters.map((role) => (
            <li key={role.id}>
              <a
                href={`#${role.id}`}
                aria-label={`${role.startDate.slice(0, 4)} · ${role.chapter}`}
              >
                <time dateTime={role.startDate}>{role.startDate.slice(0, 4)}</time>
                <span className="chapters__node" aria-hidden="true" />
                <span className="chapters__name">{role.chapter}</span>
                <span className="chapters__short" aria-hidden="true">
                  {shortLabels[role.chapter] ?? role.chapter}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </section>
  );
}

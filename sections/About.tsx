import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="shell about__layout">
        <div className="about__identity">
          <p className="eyebrow">About me</p>
          <h2 id="about-title" className="section-title">
            How I learned to lead <em>delivery.</em>
          </h2>
          <dl className="about__facts">
            {profile.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about__story">
          <p className="about__lead">{profile.aboutLead}</p>
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

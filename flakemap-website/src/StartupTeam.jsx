import "./startup-team.css";


const people = [
  {
    "id": "vo-minh-quan",
    "name": "Võ Minh Quân",
    "role": "Founder, Reliability",
    "bio": "Defines what makes a replay study useful to a release team when a run fails late in the workflow."
  },
  {
    "id": "nguyen-ha-giang",
    "name": "Nguyễn Hà Giang",
    "role": "Replay Engineering",
    "bio": "Designs controlled interruptions and seeded runs that can be compared on equal terms."
  },
  {
    "id": "le-quang-dat",
    "name": "Lê Quang Đạt",
    "role": "Release Evidence",
    "bio": "Shapes the review of changed task outputs, reproduction steps, and the evidence behind a release decision."
  }
];

export function StartupTeam({ full = false }) {

  return (
    <section id={full ? undefined : "meet-the-team"} className="startup-team" aria-labelledby="startup-team-title">
      <div className="startup-team-inner">
        <header className="startup-team-head">
          <p className="startup-team-place">Pleiku, Gia Lai, Vietnam</p>
          {full ? <h1 id="startup-team-title">The people behind FlakeMap</h1> : <h2 id="startup-team-title">The people behind FlakeMap</h2>}
          <p className="startup-team-lead">Reliability engineering and replay design for long-running agent workflows.</p>
          {!full && <a className="startup-team-link" href="/team">View team profiles <span aria-hidden="true">↗</span></a>}
        </header>
        <ul className="startup-team-grid" role="list">
          {people.map((person) => {
            const portrait = (
              <span className="startup-team-photo">
                <img src={"/team-portraits/" + person.id + ".webp"} alt="" width="600" height="750" loading="lazy" decoding="async" />
              </span>
            );
            return (
              <li id={full ? person.id : undefined} key={person.id}>
                {full ? (
                  <article className="startup-team-card" aria-labelledby={person.id + "-name"}>
                    {portrait}
                    <div className="startup-team-copy">
                      <h2 id={person.id + "-name"}>{person.name}</h2>
                      <p className="startup-team-role">{person.role}</p>
                      <p className="startup-team-bio">{person.bio}</p>
                    </div>
                  </article>
                ) : (
                  <a className="startup-team-card" href={"/team#" + person.id}>
                    {portrait}
                    <span className="startup-team-copy">
                      <strong>{person.name}</strong>
                      <span className="startup-team-role">{person.role}</span>
                      <span className="startup-team-arrow" aria-hidden="true">↗</span>
                    </span>
                  </a>
                )}
              </li>
            );
          })}
        </ul>
        <p className="startup-team-note">Illustrative team profiles with generated portraits.</p>
      </div>
    </section>
  );
}

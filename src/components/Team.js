import { teamMembers } from '../Data/team';

function Team() {
  return (
    <>
      <p className="eyebrow">The people behind 2MJ</p>
      <h2 className="section-title">Meet the team.</h2>
      <p className="notice">Team information is based on the original website and may have changed.</p>
      <div className="row g-4">
        {teamMembers.map((member) => (
          <div className="col-sm-6 col-lg-3" key={member.id}>
            <article className="info-card h-100">
              {member.image ? (
                <img
                  className="team-image"
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  width="225"
                  height="300"
                />
              ) : (
                <div className="team-image team-image-placeholder">Photo unavailable</div>
              )}
              <p className="eyebrow">{member.role}</p>
              <h3 className="h4">{member.name}</h3>
              <p className="team-description mb-0">{member.description}</p>
            </article>
          </div>
        ))}
      </div>
      <p className="notice mb-0">
        Team photos include a supplied image of Jay and photos from the <a href="https://2mjmotorbikerental.com/about-us/" target="_blank" rel="noopener noreferrer">original 2MJ website</a>.
      </p>
    </>
  );
}

export default Team;

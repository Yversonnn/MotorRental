import { teamMembers } from '../Data/team';

function Team() {
  return (
    <>
      <p className="eyebrow">The people behind 2MJ</p>
      <h2 className="section-title">Meet the team.</h2>
    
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
     
    </>
  );
}

export default Team;

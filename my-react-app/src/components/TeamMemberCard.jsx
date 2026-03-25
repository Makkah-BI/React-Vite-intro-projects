export default function TeamMemberCard({ name, role, bio, image, featured }) {
  return (
    <div className="team-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>
        <strong>{role}</strong>
      </p>
      <p>{bio}</p>
      {featured && <span className="featured-badge">⭐ Featured</span>}
    </div>
  );
}

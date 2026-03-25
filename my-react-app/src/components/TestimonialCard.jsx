import Card from "./Card";
export default function TestimonialCard({ name, role, text, image, rating }) {
  return (
    <Card className="card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>
        <strong>{role}</strong>
      </p>
      <p>{text}</p>
      {rating > 0 && (
        <span className="featured-badge">{"⭐".repeat(rating)}</span>
      )}
    </Card>
  );
}

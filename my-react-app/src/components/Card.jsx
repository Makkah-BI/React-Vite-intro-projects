export default function Card({ children, className }) {
  const cardClassName = `card ${className || ""}`.trim();
  return <div className={cardClassName}>{children}</div>;
}

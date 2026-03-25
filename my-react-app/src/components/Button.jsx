export default function Button({ children, disabled }) {
  return (
    <button disabled={disabled} className="product-button">
      {children}
    </button>
  );
}

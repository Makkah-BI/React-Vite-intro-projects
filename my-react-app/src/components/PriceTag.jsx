export default function PriceTag({ price, originalPrice }) {
  return (
    <div className="price-tag">
      <span className="current-price">${price}</span>
      {originalPrice && (
        <span className="original-price">${originalPrice}</span>
      )}
    </div>
  );
}

import Card from "./Card";
import PriceTag from "./PriceTag";
import Badge from "./Badge";
import Button from "./Button";

function ProductCard({ name, price, originalPrice, image, badge, inStock }) {
  return (
    <Card className="product-card">
      <img src={image} alt={name} />
      {badge && <Badge text={badge} />}
      <h3>{name}</h3>
      <PriceTag price={price} originalPrice={originalPrice} />
      <Button disabled={!inStock}>
        {inStock ? "Add to Cart" : "Out of Stock"}
      </Button>
    </Card>
  );
}

export default ProductCard;

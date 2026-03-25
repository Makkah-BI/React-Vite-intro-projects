import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    originalPrice: 129.99,
    image:
      "https://as2.ftcdn.net/v2/jpg/15/22/78/05/1000_F_1522780571_dFJtgupKHOZIbjZrvre70kLrMFE7lLnV.jpg",
    badge: "Sale",
    inStock: true,
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    originalPrice: null,
    image: "/lloyd-dirks-0vsk2_9dkqo-unsplash.jpg",
    badge: "New",
    inStock: true,
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 49.99,
    originalPrice: 89.99,
    image: "habib-dadkhah-zxvnrxl5OXc-unsplash.jpg",
    badge: "Sale",
    inStock: false,
  },
  {
    id: 4,
    name: "Phone Case",
    price: 19.99,
    originalPrice: null,
    image: "premium_phonecase.avif",
    badge: null,
    inStock: true,
  },
];

export default function ProductGrid() {
  return (
    <section>
      <h2>Our Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
}


import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="home-section">
      <h1>Welcome to TechStore</h1>
      <p>Discover quality products at the best prices with fast checkout.</p>
      <Link to="/products" className="btn-primary">
        Browse Products
      </Link>
    </section>
  );
}
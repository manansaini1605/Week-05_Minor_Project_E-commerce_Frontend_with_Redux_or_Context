import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import TrendingProducts from '../components/TrendingProducts';
import PromotionalSection from '../components/PromotionalSection';
import Newsletter from '../components/Newsletter';

const Home = () => {
  return (
    <main className="home-page">
      <Hero />

      <FeaturedProducts />

      <PromotionalSection />

      <TrendingProducts />

      <Newsletter />
    </main>
  );
};

export default Home;
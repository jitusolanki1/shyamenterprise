import Hero from '../components/home/Hero';
import ProductShowcase from '../components/home/ProductShowcase';
import Categories from '../components/home/Categories';
import About from '../components/home/About';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Gallery from '../components/home/Gallery';
import Testimonials from '../components/home/Testimonials';
import Contact from '../components/home/Contact';

const Home = () => {
  return (
    <div className="w-full">
      <Hero />
      <ProductShowcase />
      <Categories />
      <About />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <Contact />
    </div>
  );
};

export default Home;

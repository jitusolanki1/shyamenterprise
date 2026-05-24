import PageHeader from '../components/PageHeader';
import AboutSection from '../components/home/About';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';

const AboutPage = () => {
  return (
    <div className="w-full min-h-screen bg-primary-dark">
      <PageHeader title="Our Story" subtitle="About Shyam Enterprise" />
      
      {/* We reuse the home sections for a rich about page experience */}
      <AboutSection />
      <WhyChooseUs />
      <Testimonials />
    </div>
  );
};

export default AboutPage;

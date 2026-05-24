import PageHeader from '../components/PageHeader';
import ContactSection from '../components/home/Contact';

const ContactPage = () => {
  return (
    <div className="w-full min-h-screen bg-primary-dark">
      <PageHeader title="Contact Us" subtitle="We are here to help" />
      
      <div className="-mt-16">
        <ContactSection />
      </div>
    </div>
  );
};

export default ContactPage;

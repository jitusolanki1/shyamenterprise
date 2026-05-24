import PageHeader from '../components/PageHeader';
import GallerySection from '../components/home/Gallery';

const GalleryPage = () => {
  return (
    <div className="w-full min-h-screen bg-primary-dark">
      <PageHeader title="Our Showroom" subtitle="Visual Inspiration" />
      
      <div className="-mt-24">
        {/* Reuse the gallery section but offset the top margin since it has its own padding */}
        <GallerySection />
      </div>
    </div>
  );
};

export default GalleryPage;

import Hero from '@/components/home/Hero';
import BatchCarouselSection from '@/components/home/BatchCarousel';
import AboutSection from '@/components/home/AboutSection';
import ReunionSection from '@/components/home/ReunionSection';
import GallerySection from '@/components/home/GallerySection';
import AlumniStories from '@/components/home/AlumniStories';
import RotatingRow from '@/components/RotatingRow';

/** Render the home view. */
const Home = () => {
  return (
    <div className="min-h-screen w-full text-primary overflow-x-hidden">
      <Hero />
      <BatchCarouselSection />
      <AboutSection />
      <ReunionSection />
      <GallerySection />
      <AlumniStories />
      <RotatingRow />
    </div>
  );
};

export default Home;

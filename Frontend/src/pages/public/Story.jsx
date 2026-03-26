import React from 'react';
import OurStoryHeroSection from '../../components/OurStory/OurStoryHeroSection';
import OurStorySection from '../../components/OurStory/OurStorySection';
import OurJourney from '../../components/OurStory/OurJourney';
import Crafted from '../../components/OurStory/Crafted';
import BodyFooter from '../../components/BodyFooter';

export default function Story() {
  return (
    // <main className='p-10'>
    //   <h1 className='text-3xl font-bold mb-4'>Story Page</h1>
    //   <p className='text-gray-700'>Learn more about us on this page.</p>
    // </main>
    <>
    <OurStoryHeroSection />
    <OurStorySection />
    <OurJourney />
    <Crafted />
    <BodyFooter />
    </>
  );
}


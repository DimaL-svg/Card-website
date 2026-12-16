'sslmode=verify-full'
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/layout/Footer';
import { Suspense } from 'react';
import Skeleton from '@/components/skeletons/Skeleton';
import HeaderWrapper from '@/components/layout/HeaderWrapper';

export default function Home() {

  return ( 
<div className="app">
<Suspense fallback={<Skeleton />}>
    <HeaderWrapper />
</Suspense>
      <main>
        <Hero />
        <About />
        <Skills />
        <Suspense fallback={<Skeleton />}>
          <Projects />
        </Suspense>
        <Contact />
      </main>
      <Footer />
  </div>
  );
}

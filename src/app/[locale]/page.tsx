import { setRequestLocale } from 'next-intl/server';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/sections/Hero';
import { Outcomes } from '@/components/sections/Outcomes';
import { Problems } from '@/components/sections/Problems';
import { Process } from '@/components/sections/Process';
import { Examples } from '@/components/sections/Examples';
import { Faq } from '@/components/sections/Faq';
import { NextStep } from '@/components/sections/NextStep';
import { Contact } from '@/components/sections/Contact';
import { OrganizationJsonLd } from '@/components/StructuredData';

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <OrganizationJsonLd />
      <Nav />
      <main id="main">
        <Hero />
        <Outcomes />
        <Problems />
        <Process />
        <Examples />
        <Faq />
        <NextStep />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

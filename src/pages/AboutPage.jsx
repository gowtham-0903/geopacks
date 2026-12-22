import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import photos from 'virtual:geopacks-photos';
import ProcessVideo from '../components/ui/ProcessVideo';
import Seo from '../components/seo/Seo';
import PageHero from '../components/sections/PageHero';
import CTASection from '../components/sections/CTASection';
import { business, organizationSchema } from '../config/site';
import { breadcrumbSchema } from '../config/schema';

const photo = photos.find(item => item.feature === 'about');

const AboutPage = () => (
  <>
    <Seo title="PET Packaging Manufacturer in Pollachi Since 2014"
      description="Meet Geopacks in Poolankinar, near Pollachi. Explore how we match PET bottles, food jars, closures and preforms to filling and packing requirements."
      path="/about"
      schema={[breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]), organizationSchema]} />
    <PageHero breadcrumb="About" kicker="About Geopacks" title="Making PET packaging in Pollachi since 2014"
      subtitle="We manufacture food-grade PET packaging for water bottlers, beverage makers, edible oil mills, dairies and food producers." />
    <section className="container-x grid gap-12 py-16 lg:grid-cols-2">
      <div>
        <h2 className="mb-5 text-3xl">What we make</h2>
        <p className="leading-relaxed">Some buyers need empty bottles ready for their filling line. Others blow bottles or jars themselves and buy preforms by weight and neck finish. We work with both types of business, from our base on the Pollachi–Udumalpet Road in Tamil Nadu, India.</p>
        <p className="mt-4 leading-relaxed">Our standard range includes 200 ml to 2 litre PET bottles and round and square food jars. We also supply closures and offer custom mould development, screen printing and offset printing.</p>
        <Link to="/products" className="btn-primary mt-6">Compare our products <ArrowUpRight size={17} /></Link>
      </div>
      <div className="rounded-2xl bg-steel-50 p-7">
        <h2 className="text-2xl">Before you approve a pack</h2>
        <p className="mt-4 leading-relaxed">Tell us what goes inside, how you fill it and which cap you use. For a repeat order, a drawing or previous sample helps us match the specification.</p>
        <p className="mt-4 leading-relaxed">If your purchasing team requires a resin declaration, test report or a specific compliance document, include that request in your enquiry. We will confirm what is available for your product before you order.</p>
        <Link to="/services" className="mt-5 inline-flex items-center gap-2 font-bold text-accent-dark">How we handle a new pack <ArrowUpRight size={17} /></Link>
      </div>
    </section>
    <section className="container-x mb-16" aria-labelledby="about-media">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-3xl" id="about-media">PET packaging in use</h2>
        <Link className="inline-flex items-center gap-2 font-bold text-accent-dark" to="/gallery">
          Explore the gallery <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="grid gap-7 md:grid-cols-2">
        <figure>
          <img src={photo.thumb} alt={photo.alt} loading="lazy" decoding="async"
            className="aspect-video w-full rounded-2xl object-cover" />
          <figcaption className="mt-3 text-sm font-semibold text-ink-900">Capped PET bottles</figcaption>
        </figure>
        <ProcessVideo clip="process" title="Bottles on the filling line" />
      </div>
    </section>
    <section className="container-x mb-16 grid items-center gap-8 md:grid-cols-2">
      <div>
        <h2 className="text-2xl">Our location</h2>
        <address className="mt-4 not-italic">{business.address.line1}, {business.address.line2}, {business.address.city}, {business.address.region} {business.address.postalCode}, India</address>
        <p className="mt-3">{business.hours}</p>
        <a href={business.mapsShareUrl} className="mt-4 inline-flex items-center gap-2 font-bold text-accent-dark">Open in Google Maps <ArrowUpRight size={17} /></a>
      </div>
      <iframe title="Geopacks location near Pollachi" loading="lazy" className="w-full rounded-2xl border-0" height="290" src={business.mapsEmbedUrl} />
    </section>
    <CTASection />
  </>
);

export default AboutPage;

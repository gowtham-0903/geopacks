import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/seo/Seo';
import Hero from '../components/sections/Hero';
import ClientMarquee from '../components/sections/ClientMarquee';
import FAQ from '../components/sections/FAQ';
import CTASection from '../components/sections/CTASection';
import RangeLinks from '../components/sections/RangeLinks';
import { organizationSchema } from '../config/site';
import { faqSchema, websiteSchema } from '../config/schema';
import { faqs } from '../config/faq';

const HomePage = () => (
  <>
    <Seo
      title="PET Bottle & Jar Manufacturer in Tamil Nadu"
      description="Geopacks manufactures PET bottles, jars and preforms in Pollachi, India. Compare sizes and caps for water, juice, oil and ghee. Request a bulk quote."
      schema={[organizationSchema, websiteSchema, faqSchema(faqs)]}
    />
    <Hero />
    <section className="container-x py-16 md:py-24">
      <p className="kicker">Product catalogue</p>
      <h2 className="mt-3 text-3xl md:text-4xl">What are you packing?</h2>
      <p className="mb-9 mt-4 max-w-2xl leading-relaxed">Choose a product to see sizes, empty weights and neck details. If you blow your own bottles, go straight to the preform specifications.</p>
      <RangeLinks />
      <Link className="btn-primary mt-7" to="/products">View all specifications <ArrowRight size={17} /></Link>
    </section>
    <section className="bg-steel-50 py-16">
      <div className="container-x grid gap-8 md:grid-cols-2">
        <div>
          <p className="kicker">Sourcing a second supplier?</p>
          <h2 className="mt-4 text-3xl">Start with the pack you use today</h2>
          <p className="mt-5 leading-relaxed">Send a photo of your empty container and cap, its capacity and weight, and your delivery PIN. Our Pollachi team can check the closest standard format before you consider a new mould.</p>
          <Link className="mt-5 inline-flex items-center gap-2 font-bold text-accent-dark" to="/about">About Geopacks <ArrowRight size={17} /></Link>
        </div>
        <div className="rounded-2xl bg-white p-7 shadow-card">
          <h3 className="text-xl">Why the same size can cost differently</h3>
          <p className="mt-4 leading-relaxed">Our 500 ml water bottle weighs 13 g. The 500 ml juice bottle weighs 22.5 g. For edible oil we list 19.5 g and 33 g options. Compare the application, closure and empty weight when reviewing a price per bottle.</p>
          <Link className="mt-5 inline-flex items-center gap-2 font-bold text-accent-dark" to="/pet-edible-oil-bottles">View oil bottle options <ArrowRight size={17} /></Link>
        </div>
      </div>
    </section>
    <section className="pt-14">
      <h2 className="container-x mb-8 text-center text-2xl">Brands associated with Geopacks</h2>
      <ClientMarquee />
    </section>
    <FAQ />
    <CTASection />
  </>
);

export default HomePage;

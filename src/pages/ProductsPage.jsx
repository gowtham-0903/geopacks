import { Link } from 'react-router-dom';
import Seo from '../components/seo/Seo';
import PageHero from '../components/sections/PageHero';
import CTASection from '../components/sections/CTASection';
import RangeLinks from '../components/sections/RangeLinks';
import Specs from '../components/sections/Specs';
import { allGroups } from '../config/ranges';
import { breadcrumbSchema, productCatalogSchema } from '../config/schema';

export default function ProductsPage() {
  return (
    <>
      <Seo
        title="PET Bottle, Jar & Preform Specifications"
        description="Compare 16 PET bottle variants, four food jars and 27 preform specifications. Choose an empty weight, capacity and neck size for a Geopacks quote."
        path="/products"
        schema={[breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Products', path: '/products' }]), productCatalogSchema]}
      />
      <PageHero breadcrumb="Products" title="PET packaging catalogue"
        subtitle="Compare all bottle, jar and preform specifications below. Choose Quote beside a row to send that exact specification to our team." />
      <nav aria-label="Jump to specifications" className="container-x flex flex-wrap gap-2 py-8">
        {['Bottles', 'Jars', 'Preforms'].map((label) => (
          <a key={label} href={'#' + label.toLowerCase()} className="btn-ghost !px-3 text-sm">{label}</a>
        ))}
        <Link to="/pet-caps-closures" className="btn-ghost !px-3 text-sm">Caps and closures</Link>
      </nav>
      <div className="container-x space-y-14 pb-16">
        <section id="bottles"><Specs showNote={false} groups={allGroups.slice(0, 1)} /></section>
        <section id="jars"><Specs showNote={false} groups={allGroups.slice(1, 3)} /></section>
        <section id="preforms"><Specs groups={allGroups.slice(3)} /></section>
        <section>
          <h2 className="mb-6 text-2xl">Browse by application</h2>
          <RangeLinks />
        </section>
      </div>
      <CTASection title="Need a different shape or size?" subtitle="Send the capacity, target weight and filling requirements to discuss a custom pack." />
    </>
  );
}

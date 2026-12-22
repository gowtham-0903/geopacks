import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';
import { business } from '../../config/site';
import PackagingCard from './PackagingCard';
import { GridPattern } from '../ui/Decor';

const Hero = () => (
  <section className="relative overflow-hidden bg-ink-900 bg-mesh-ink pb-16 pt-32 text-white md:pb-24 md:pt-44">
    <GridPattern className="opacity-[0.05]" />
    <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <div className="kicker text-accent-light">Pollachi, India · Since {business.foundedYear}</div>
        <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl xl:text-6xl">
          PET bottle &amp; jar manufacturer <span className="text-gradient">in Tamil Nadu</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel-100">
          Geopacks makes food-grade PET bottles, jars and preforms for water, juice, edible oil and food brands.
          Compare sizes, weights and neck dimensions, then ask us about caps and delivery to Tamil Nadu or Kerala.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/products" className="btn-accent">Compare products <ArrowUpRight size={19} /></Link>
          <Link to="/contact#enquiry" className="btn-ghost">Get a bulk quote</Link>
        </div>
        <a href={'tel:+' + business.phoneRaw} className="mt-6 inline-flex items-center gap-2 font-semibold text-accent-light">
          <Phone size={16} /> {business.phone}
        </a>
      </div>
      <PackagingCard />
    </div>
  </section>
);

export default Hero;

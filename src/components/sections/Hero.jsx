import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone, ArrowRight } from 'lucide-react';
import { business } from '../../config/site';
import { counts } from '../../config/products';
import { GridPattern } from '../ui/Decor';

// Schematic packaging outlines, deliberately independent of customer or factory photography.
const PackagingIllustration = () => (
  <svg viewBox="0 0 460 255" fill="none" aria-hidden="true" className="w-full text-accent-light">
    <defs>
      <linearGradient id="wall" x1="0" x2="1" y1="0" y2="0">
        <stop stopColor="#9deee4" stopOpacity=".32" /><stop offset=".34" stopColor="white" stopOpacity=".06" />
        <stop offset=".82" stopColor="#2bd4c0" stopOpacity=".18" /><stop offset="1" stopColor="#9deee4" stopOpacity=".38" />
      </linearGradient>
    </defs>
    <g stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path strokeDasharray="3 5" opacity=".45" d="M19 39h422M19 214h422M109 15v220M246 15v220M373 15v220" />
      <path fill="url(#wall)" d="M91 44h36v19c0 17 32 19 32 49v89q0 13-13 13H72q-13 0-13-13v-89c0-30 32-32 32-49z" />
      <path d="M59 110h100M59 119h100M59 177h100M59 186h100M59 195h100M87 57h44" />
      <rect x="88" y="26" width="42" height="23" rx="4" fill="#1d8a82" />
      <path fill="url(#wall)" d="M201 108h90v10q14 4 14 20v59q0 17-17 17h-84q-17 0-17-17v-59q0-16 14-20z" />
      <rect x="195" y="91" width="102" height="21" rx="5" fill="#1d8a82" />
      <path d="M188 135h116M187 195h118M187 189h118M196 105h100" />
      <path fill="url(#wall)" d="M355 89h36v30l-3 12v67a15 16 0 0 1-30 0v-67l-3-12z" />
      <path d="M351 98l44-4M351 106l44-4M351 114l44-4M350 119h46M365 135v62q0 8 8 8" />
      <path stroke="white" opacity=".55" strokeWidth="3" strokeLinecap="round" d="M71 134v27M71 102q1-7 11-14M200 147v27" />
    </g>
    <g fill="currentColor" fontSize="12" textAnchor="middle" letterSpacing="2">
      <text x="109" y="244">BOTTLE</text><text x="246" y="244">JAR</text><text x="373" y="244">PREFORM</text>
    </g>
  </svg>
);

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
      <div className="rounded-3xl border border-white/15 bg-white/[0.045] p-5 md:p-8">
        <PackagingIllustration />
        <div className="my-6 grid grid-cols-3 divide-x divide-white/20 border-y border-white/15 py-5 text-center">
          {[[counts.bottles, 'Bottle variants'], [counts.jars, 'Jar formats'], [counts.preforms, 'Preform specs']].map(([value, label]) => (
            <div key={label} className="px-1"><strong className="block text-2xl">{value}</strong><span className="text-xs text-steel-200 sm:text-sm">{label}</span></div>
          ))}
        </div>
        <Link to="/pet-edible-oil-bottles" className="flex items-center justify-between gap-4 font-semibold text-accent-light">
          Compare 500 ml oil bottle weights <ArrowRight className="shrink-0" size={19} />
        </Link>
      </div>
    </div>
  </section>
);

export default Hero;

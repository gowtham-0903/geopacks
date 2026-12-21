import { Link } from 'react-router-dom';
import {
  Box,
  Package,
  Droplet,
  Layers,
  Settings,
  Printer,
  Truck,
  ArrowUpRight,
} from 'lucide-react';
import Seo from '../components/seo/Seo';
import PageHero from '../components/sections/PageHero';
import CTASection from '../components/sections/CTASection';
import SectionTitle from '../components/ui/SectionTitle';
import { Stagger, StaggerItem, Reveal } from '../components/ui/Motion';
import { breadcrumbSchema } from '../config/schema';

const serviceItems = [
  {
    icon: Box,
    href: '/products',
    label: 'See bottle sizes',
    title: 'PET Bottle Manufacturing',
    desc: 'Compare round bottles from 200 ml to 2 litres for water, juice and edible oil.',
  },
  {
    icon: Package,
    href: '/pet-preforms',
    label: 'Compare preforms',
    title: 'PET Preforms',
    desc: 'Select by weight and neck finish for water, juice, carbonated drinks and jars.',
  },
  {
    icon: Droplet,
    href: '/pet-ghee-jars',
    label: 'View jars',
    title: 'PET Jars',
    desc: 'Wide-mouth jars ideal for food products such as pickles, powders, and pastes.',
  },
  {
    icon: Layers,
    href: '/pet-caps-closures',
    label: 'Check cap fit',
    title: 'Caps & Closures',
    desc: 'Check the thread, liner, seal and cap colour against your current container.',
  },
  {
    icon: Settings,
    href: '/custom-pet-bottles',
    label: 'Plan a mould',
    title: 'Custom moulding',
    desc: 'Custom bottle shapes developed and tailored to your brand and filling requirements.',
  },
  {
    icon: Printer,
    href: '/custom-pet-bottles',
    label: 'Plan artwork',
    title: 'Printing Services',
    desc: 'Branding solutions including screen and offset printing for product identity.',
  },
  {
    icon: Truck,
    href: '/contact#enquiry',
    label: 'Ask about freight',
    title: 'Logistics & Delivery',
    desc: 'Share your delivery PIN and dispatch frequency to check freight and lead time.',
  },
];

const workflow = [
  { step: '01', title: 'Requirement', desc: 'Share product type, capacity, and quantity.' },
  { step: '02', title: 'Specification', desc: 'Agree on shape, weight, closure and any tooling needed.' },
  { step: '03', title: 'Production', desc: 'Confirm the agreed specification and production schedule.' },
  { step: '04', title: 'Delivery', desc: 'Check the packing method, destination and dispatch date.' },
];

const ServicesPage = () => (
  <>
    <Seo
      title="PET Manufacturing, Moulding & Printing Services"
      description="Plan PET bottle and jar manufacturing, preform sourcing, cap selection and printing with Geopacks. Check custom mould and delivery requirements."
      path="/services"
      schema={breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
      ])}
    />

    <PageHero
      kicker="Our Services"
      breadcrumb="Services"
      title="PET manufacturing and printing services"
      subtitle="Choose a standard container, discuss a custom mould or plan a change to your existing bottle, cap or printed artwork."
    />

    <section className="section-shell bg-white">
      <div className="container-x">
        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceItems.map((service, i) => (
            <StaggerItem key={service.title}>
              <div className="group flex h-full flex-col rounded-2xl border border-steel-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-card">
                <div className="mb-5 flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent-dark transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <service.icon size={22} />
                  </div>
                  <span className="font-display text-2xl font-extrabold text-steel-200">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h2 className="mb-2 font-display text-xl font-bold text-ink-900">{service.title}</h2>
                <p className="flex-1 text-ink-800/75">{service.desc}</p>
                <Link to={service.href} className="mt-4 inline-flex items-center gap-2 font-bold text-accent-dark">
                  {service.label} <ArrowUpRight size={16} />
                </Link>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>

    {/* Workflow */}
    <section className="section-shell bg-steel-50">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTitle alignment="center" subtitle="How we work" title="From brief to bottle in four steps" />
        </div>
        <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((w) => (
            <StaggerItem key={w.step}>
              <div className="relative h-full rounded-2xl border border-steel-100 bg-white p-7 shadow-sm">
                <span className="font-display text-4xl font-extrabold text-accent-dark">{w.step}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-ink-900">{w.title}</h3>
                <p className="mt-2 text-sm text-ink-800/65">{w.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 text-center">
          <Link to="/contact" className="btn-primary">
            Start your project <ArrowUpRight className="h-5 w-5" />
          </Link>
        </Reveal>
      </div>
    </section>

    <CTASection />
  </>
);

export default ServicesPage;

import { Link } from 'react-router-dom';
import { ChevronRight, MessageCircle, ArrowUpRight } from 'lucide-react';
import Seo from '../components/seo/Seo';
import FAQ from '../components/sections/FAQ';
import Specs from '../components/sections/Specs';
import RangeLinks from '../components/sections/RangeLinks';
import { quotePath, rangeBySlug } from '../config/ranges';
import { breadcrumbSchema, faqSchema, specificationSchema } from '../config/schema';
import { whatsappUrl } from '../config/site';

export default function RangePage({ range }) {
  const path = '/' + range.slug;
  const enquiry = quotePath(range.type, range.name);
  const subject = range.name.startsWith('PET') ? range.name : range.name.toLowerCase();
  const chat = whatsappUrl(`Hi Geopacks, I need a quote for ${subject}. Size or specification: __. Quantity: __. Delivery PIN: __.`);
  const sections = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: range.name, path },
  ];
  return (
    <>
      <Seo title={range.title} description={range.description} path={path}
        schema={[breadcrumbSchema(sections), faqSchema(range.questions), range.groups && specificationSchema(range)].filter(Boolean)} />
      <section className="relative overflow-hidden bg-ink-900 bg-mesh-ink pb-14 pt-32 text-white md:pt-36">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-steel-200">
            <Link to="/">Home</Link><ChevronRight size={15} aria-hidden="true" />
            <Link to="/products">Products</Link><ChevronRight size={15} aria-hidden="true" />
            <span aria-current="page">{range.name}</span>
          </nav>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-5xl">{range.heading}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-steel-100">{range.intro}</p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link to={enquiry} className="btn-accent">Get a bulk quote <ArrowUpRight size={18} /></Link>
            <a href={chat} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-3 font-bold text-accent-light">
              <MessageCircle size={19} /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
      <section className="container-x grid items-start gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_300px]">
        {range.groups ? <Specs groups={range.groups} /> : (
          <ol className="space-y-8">
            {range.checklist.map(([heading, text], index) => (
              <li key={heading}>
                <h2 className="mb-2 text-2xl"><span className="mr-3 text-accent-dark">0{index + 1}</span>{heading}</h2>
                <p className="max-w-2xl leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        )}
        <aside className="rounded-2xl bg-steel-50 p-6 lg:sticky lg:top-28">
          <h2 className="text-xl">What to send us</h2>
          <p className="mt-3 leading-relaxed">{range.tip}</p>
          <p className="mt-3 text-sm leading-relaxed">For delivery in Tamil Nadu or Kerala, include your town and PIN. We confirm the minimum order, cost and dispatch date with your quote.</p>
          <Link to={enquiry} className="btn-primary mt-5">Request a quote</Link>
        </aside>
      </section>
      <section className="bg-steel-50 py-12">
        <div className="container-x">
          <h2 className="mb-5 text-2xl">Related packaging</h2>
          <RangeLinks items={range.related.map((slug) => rangeBySlug[slug])} />
          <Link className="mt-3 inline-flex items-center gap-2 font-bold text-accent-dark" to="/products">Full catalogue <ArrowUpRight size={18} /></Link>
        </div>
      </section>
      <FAQ questions={range.questions} title={'Questions about ' + subject} />
    </>
  );
}

import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { FloatingShapes, GridPattern } from '../ui/Decor';

const PageHero = ({ kicker, title, subtitle, breadcrumb, showShapes = true }) => (
  <section className="relative overflow-hidden bg-ink-900 bg-mesh-ink pb-12 pt-32 text-white md:pb-16 md:pt-36">
    <GridPattern className="opacity-[0.05]" />
    {showShapes && <FloatingShapes />}
    <div className="container-x relative">
      {breadcrumb && (
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-steel-200">
          <Link to="/" className="hover:text-accent-bright">Home</Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <span aria-current="page">{breadcrumb}</span>
        </nav>
      )}
      {kicker && <div className="kicker mb-4 text-accent-light">{kicker}</div>}
      <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-5xl">{title}</h1>
      {subtitle && <p className="mt-5 max-w-3xl text-lg text-steel-100">{subtitle}</p>}
    </div>
  </section>
);

export default PageHero;

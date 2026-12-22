import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowDown, Expand, MessageCircle, X } from 'lucide-react';
import media from 'virtual:geopacks-photos';
import Seo from '../components/seo/Seo';
import PackagingCard from '../components/sections/PackagingCard';
import PageHero from '../components/sections/PageHero';
import ProcessVideo from '../components/ui/ProcessVideo';
import { SITE_URL, whatsappUrl } from '../config/site';
import { breadcrumbSchema } from '../config/schema';

const photos = media.filter(photo => !['GP-C86F74', 'GP-8A8BE5'].includes(photo.code));

const gallery = {
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  name: 'Geopacks product gallery',
  url: SITE_URL + '/gallery',
  image: photos.map(photo => ({
    '@type': 'ImageObject', contentUrl: SITE_URL + photo.src,
    thumbnailUrl: SITE_URL + photo.thumb, caption: photo.alt,
  })),
};

function PhotoViewer({ index, setIndex }) {
  const dialog = useRef(null);
  const start = useRef(null);
  const photo = photos[index];
  const step = amount => setIndex(previous => (previous + amount + photos.length) % photos.length);
  const question = whatsappUrl('Hi Geopacks, I’m interested in ' + photo.title + ' (' + photo.code +
    '). ' + SITE_URL + '/gallery#' + photo.code + ' Quantity: __. Delivery PIN: __.');

  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="photo-name" onCancel={() => setIndex(null)}
      onClick={event => { if (event.target === dialog.current) setIndex(null); }}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') step(1);
        if (event.key === 'ArrowLeft') step(-1);
      }}
      className="m-auto w-[94vw] max-w-4xl rounded-2xl bg-white p-0 shadow-lift backdrop:bg-ink-950/85">
      <div>
        <div className="flex items-center justify-between gap-2 px-4 py-2 text-ink-900 md:px-6">
          <p aria-live="polite" className="text-sm font-bold">Photo {index + 1} of {photos.length}</p>
          <div className="flex gap-1">
            <button type="button" aria-label="Previous photo" className="rounded-full p-3 hover:bg-steel-100" onClick={() => step(-1)}><ArrowLeft size={20} /></button>
            <button type="button" aria-label="Next photo" className="rounded-full p-3 hover:bg-steel-100" onClick={() => step(1)}><ArrowRight size={20} /></button>
            <button type="button" aria-label="Close photo" className="ml-2 rounded-full bg-ink-900 p-3 text-white" onClick={() => setIndex(null)}><X size={20} /></button>
          </div>
        </div>
        <img key={photo.id} src={photo.src} alt={photo.alt}
          className="h-[58dvh] max-h-[720px] w-full touch-pan-y object-contain"
          onTouchStart={event => { start.current = event.touches[0].clientX; }}
          onTouchEnd={event => {
            if (start.current === null) return;
            const distance = event.changedTouches[0].clientX - start.current;
            if (Math.abs(distance) > 55) step(distance < 0 ? 1 : -1);
            start.current = null;
          }} />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-steel-100 p-4 md:p-6">
          <div>
            <h2 className="text-lg" id="photo-name">{photo.title}</h2>
            <p className="text-sm text-ink-800/75">Photo reference {photo.code}</p>
          </div>
          <a className="btn-accent text-sm" href={question} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} /> Ask about this photo
          </a>
        </div>
      </div>
    </dialog>
  );
}

export default function GalleryPage() {
  const [index, setIndex] = useState(null);
  return (
    <>
      <Seo title="PET Bottle & Jar Gallery & Packaging Videos" path="/gallery"
        description="Browse Geopacks PET bottles, jars and water and oil packaging photos. Watch the production videos or send a photo reference to our team in Pollachi."
        image={SITE_URL + (photos[0]?.src || '/android-chrome-512x512.png')}
        schema={[breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Gallery', path: '/gallery' }]), gallery]} />
      <PageHero showShapes={false} breadcrumb="Gallery" title="Product gallery"
        subtitle="Explore our PET bottles and jars up close. Open a photo to ask about a shape, or watch how bottles are formed and filled." />
      <section className="container-x pb-16 pt-9 md:pt-12" aria-labelledby="photos-heading">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 id="photos-heading" className="flex items-center gap-3 text-2xl md:text-3xl">
            Product photos <span className="rounded-full bg-accent/10 px-3 py-1 text-sm tracking-normal text-accent-dark">{photos.length}</span>
          </h2>
          <a href="#videos" className="inline-flex items-center gap-2 py-2 text-sm font-bold text-accent-dark">Watch videos <ArrowDown size={16} /></a>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
          {photos.map((photo, i) => (
            <button key={photo.id} id={photo.code} type="button" onClick={() => setIndex(i)}
              aria-haspopup="dialog" aria-label={'Enlarge ' + photo.title + ' ' + photo.code}
              className="group self-start rounded-2xl text-left outline-accent-dark outline-offset-4 target:outline target:outline-2">
              <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl border border-steel-200 bg-white transition hover:border-accent">
                <img src={photo.thumb} alt={photo.alt} loading={i < 4 ? 'eager' : 'lazy'} decoding="async"
                  className={'h-full w-full transition-transform duration-500 motion-safe:group-hover:scale-105 ' +
                    (photo.feature ? 'object-cover' : 'object-contain')} />
                <span className="absolute bottom-2 right-2 rounded-full border border-steel-100 bg-white/95 p-2 text-ink-900 shadow-sm group-hover:bg-ink-900 group-hover:text-white md:bottom-4 md:right-4">
                  <Expand size={16} aria-hidden="true" />
                </span>
              </span>
              <span className="mt-3 block text-sm font-bold text-ink-900 md:text-base">{photo.title}</span>
              <span className="mt-1 block font-mono text-xs text-ink-800/75">{photo.code}</span>
            </button>
          ))}
        </div>
      </section>
      <section className="bg-steel-50 py-14" id="videos">
        <div className="container-x">
          <h2 className="mb-7 text-3xl">Packaging videos</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <ProcessVideo clip="heroBlowing" title="PET bottle production" />
            <ProcessVideo clip="process" title="Bottles on the filling line" />
          </div>
        </div>
      </section>
      <section className="bg-ink-900 bg-mesh-ink py-14 text-white md:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h2 className="text-3xl text-white md:text-4xl">Found a shape you like?</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-steel-100">
              Open a photo to send its reference on WhatsApp. Include the capacity, quantity and delivery PIN so we can check the closest bottle and cap.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/products" className="btn-accent">Compare specifications <ArrowRight size={18} /></Link>
              <Link to="/contact#enquiry" className="btn-ghost">Get a bulk quote</Link>
            </div>
          </div>
          <PackagingCard />
        </div>
      </section>
      {index !== null && <PhotoViewer index={index} setIndex={setIndex} />}
    </>
  );
}

import { Head } from 'vite-react-ssg';
import { SITE_URL, business } from '../../config/site';

const Seo = ({ title, description, path = '/', image = SITE_URL + '/android-chrome-512x512.png', schema = [], noIndex = false }) => {
  const fullTitle = title + ' | ' + business.name;
  const canonical = SITE_URL + path;
  const schemas = Array.isArray(schema) ? schema : [schema];

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noIndex ? 'noindex,follow' : 'index,follow,max-image-preview:large'} />
      {!noIndex && <link rel="canonical" href={canonical} />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:site_name" content={business.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content="Geopacks PET packaging" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content="Geopacks PET packaging" />
      {schemas.map((entry, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(entry).replace(/</g, '\\u003c')}
        </script>
      ))}
    </Head>
  );
};

export default Seo;

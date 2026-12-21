import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingWhatsApp from './components/ui/FloatingWhatsApp';
import ScrollProgress from './components/ui/ScrollProgress';

function App() {
  const { pathname, hash, search } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, search]);

  function trackContact(event) {
    const href = event.target.closest('a')?.getAttribute('href') || '';
    const method = href.startsWith('https://wa.me/') ? 'whatsapp' : href.startsWith('tel:') ? 'phone' : '';
    if (method) window.gtag?.('event', 'contact_click', { method });
  }

  return (
    <div className="flex min-h-screen flex-col bg-white" onClick={trackContact}>
      <ScrollProgress />
      <Navbar />
      <main className="min-w-0 flex-1"><Outlet /></main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;

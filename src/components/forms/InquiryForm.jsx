import { useEffect, useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { business, whatsappUrl } from '../../config/site';
import { useLocation } from 'react-router-dom';
import { quoteOptions, quoteSelection } from '../../config/ranges';

const productTypes = [...new Set(Object.values(quoteOptions))];

const initialState = {
  fullName: '',
  companyName: '',
  phone: '',
  email: '',
  productType: '',
  selectedProduct: '',
  quantity: '',
  location: '',
  requirements: '',
};

const inputClass =
  'block w-full min-w-0 max-w-full mt-1 font-normal rounded-xl border border-steel-200 bg-white px-4 py-3 text-ink-900 outline-none transition-all placeholder:text-ink-800/60 focus:border-accent focus:ring-2 focus:ring-accent/30';

const InquiryForm = (props) => {
  const { search } = useLocation();
  return <QuoteForm key={search} search={search} {...props} />;
};

const QuoteForm = ({ submitLabel = 'Send enquiry', search }) => {
  const [status, setStatus] = useState('idle'); // idle | error | failed | sending | success
  // A direct visit hydrates the generic static contact page. Apply query choices after hydration.
  const [formData, setFormData] = useState(initialState);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setFormData({ ...initialState, ...quoteSelection(search) });
    setReady(true);
  }, [search]);
  const products = Object.keys(quoteOptions).filter((label) => quoteOptions[label] === formData.productType);

  const handleChange = ({ target: { name, value } }) => {
    if (status !== 'sending') setStatus('idle');
    setFormData((prev) => ({
      ...prev, [name]: value,
      ...(name === 'productType' ? { selectedProduct: '' } : {}),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!ready || status === 'sending') return;
    const required = ['companyName', 'phone', 'productType', 'quantity', 'location'];
    const firstMissing = required.find((f) => !formData[f].trim());
    if (firstMissing) {
      setStatus('error');
      const el = e.currentTarget.querySelector(`[name="${firstMissing}"]`);
      if (el) el.focus();
      return;
    }

    setStatus('sending');

    const payload = {
      access_key: business.web3formsKey,
      subject: `Geopacks Inquiry — ${formData.productType}`,
      from_name: formData.companyName,
      ...(formData.email && { replyto: formData.email }),
      'Full Name': formData.fullName,
      'Company Name': formData.companyName,
      'Phone Number': formData.phone,
      'Email Address': formData.email,
      'Product Type': formData.productType,
      'Selected Product': formData.selectedProduct || '-',
      'Quantity Required': formData.quantity,
      'Preferred Delivery Location': formData.location,
      'Additional Requirements': formData.requirements,
    };

    const send = (body) =>
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });

    // Copy goes to a second inbox; its failure shouldn't affect the visitor.
    if (business.web3formsCopyKey) {
      send({ ...payload, access_key: business.web3formsCopyKey }).catch(() => {});
    }

    try {
      const res = await send(payload);
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
        setFormData(initialState);
        // Analytics failures must never turn a delivered enquiry into a failed submission.
        queueMicrotask(() => window.gtag?.('event', 'generate_lead', { product_type: formData.productType }));
      } else {
        setStatus('failed');
      }
    } catch {
      setStatus('failed');
    }
  };

  const sending = status === 'sending';
  const pack = formData.selectedProduct || formData.productType;
  const chat = whatsappUrl(pack ? `Hi Geopacks, I need a quote for ${pack}. Quantity: __. Delivery PIN: __.` : undefined);

  return (
    <form method="post" onSubmit={handleSubmit} className="space-y-5">
      <p className="break-words text-sm text-ink-800/75">
        Prefer to contact us directly? <a className="font-semibold text-accent-dark underline" href={chat} target="_blank" rel="noopener noreferrer">WhatsApp us</a> or email <a className="font-semibold text-accent-dark underline" href={'mailto:' + business.email}>{business.email}</a>.
      </p>
      <fieldset disabled={!ready || sending} className="grid min-w-0 grid-cols-1 gap-5 text-sm font-semibold text-ink-900 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <label className="min-w-0">Company or business name
          <input required name="companyName" autoComplete="organization" value={formData.companyName} onChange={handleChange} className={inputClass} />
        </label>
        <label className="min-w-0">Phone number
          <input required type="tel" inputMode="tel" name="phone" autoComplete="tel" minLength={7} maxLength={22} value={formData.phone} onChange={handleChange} className={inputClass} />
        </label>
        <label className="col-span-full min-w-0">Product type
          <select required name="productType" value={formData.productType} onChange={handleChange} className={inputClass}>
            <option value="">Choose a product</option>
            {productTypes.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="col-span-full min-w-0">Specification (optional)
          <select name="selectedProduct" disabled={!formData.productType} value={formData.selectedProduct} onChange={handleChange} className={inputClass}>
            <option value="">Help me choose</option>
            {products.map((item) => <option key={item}>{item}</option>)}
          </select>
          {formData.selectedProduct && <span className="mt-2 block break-words text-sm font-medium text-accent-dark">{formData.selectedProduct}</span>}
        </label>
        <label className="min-w-0">Estimated quantity
          <input required name="quantity" value={formData.quantity} onChange={handleChange} placeholder="Units per order" className={inputClass} />
        </label>
        <label className="min-w-0">Delivery town or PIN
          <input required name="location" autoComplete="address-level2" value={formData.location} onChange={handleChange} className={inputClass} />
        </label>
        <label className="min-w-0">Your name (optional)
          <input name="fullName" autoComplete="name" value={formData.fullName} onChange={handleChange} className={inputClass} />
        </label>
        <label className="min-w-0">Email (optional)
          <input type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} className={inputClass} />
        </label>
        <label className="col-span-full min-w-0">Other requirements (optional)
          <textarea name="requirements" value={formData.requirements} onChange={handleChange} rows={3}
            placeholder="Cap, filling temperature, sample request or delivery date" className={inputClass} />
        </label>
      </fieldset>

      <div aria-live="polite">
        {status === 'error' && (
          <p className="flex items-center gap-2 text-sm text-red-600">
            <AlertCircle className="h-4 w-4" aria-hidden="true" /> Please fill all required fields and try again.
          </p>
        )}
        {status === 'failed' && (
          <p className="flex items-center gap-2 text-sm text-red-600">
            <AlertCircle className="h-4 w-4" aria-hidden="true" /> Sorry, we couldn't send your inquiry right now. Please call or WhatsApp us at {business.phone}, or email {business.email}.
          </p>
        )}
        {status === 'success' && (
          <p className="flex items-center gap-2 text-sm font-medium text-accent-dark">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Thank you — your inquiry has been sent to Geopacks.
          </p>
        )}
      </div>

      <button type="submit" disabled={!ready || sending} className="btn-accent w-full disabled:opacity-70 md:w-auto">
        {sending ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> Sending…
          </>
        ) : (
          <>
            {submitLabel} <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
};

export default InquiryForm;

import { Plus } from 'lucide-react';
import { faqs } from '../../config/faq';

const FAQ = ({ questions = faqs, title = 'Questions from packaging buyers' }) => (
  <section className="bg-white py-14 md:py-20">
    <div className="container-x grid items-start gap-8 lg:grid-cols-3">
      <h2 className="text-3xl font-extrabold leading-tight">{title}</h2>
      <div className="divide-y divide-steel-200 border-y border-steel-200 lg:col-span-2">
        {questions.map(([question, answer], index) => (
          <details key={question} className="group" open={index === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display font-semibold text-ink-900">
              {question}
              <Plus aria-hidden="true" className="h-5 w-5 shrink-0 text-accent-dark transition-transform group-open:rotate-45" />
            </summary>
            <p className="max-w-3xl pb-6 pr-6 leading-relaxed">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQ;

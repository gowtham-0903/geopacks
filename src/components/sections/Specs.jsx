import { Link } from 'react-router-dom';
import { choices, quotePath, specLabel } from '../../config/ranges';

export default function Specs({ groups, showNote = true }) {
  return (
    <div className="space-y-10">
      {groups.map(({ title, rows }) => {
        const preform = Boolean(rows[0].itemNo);
        const columns = preform ? ['Preform specification', 'Neck', 'Quote'] : ['Format', 'Capacity', 'Weight', 'Neck', 'Quote'];
        return (
          <div key={title} className="min-w-0">
            <h2 className="mb-4 text-2xl">{title}</h2>
            <div className="overflow-x-auto rounded-xl border border-steel-200">
              <table className="specs w-full text-left text-sm tabular-nums">
                <caption className="sr-only">{title} and quotation links</caption>
                <thead className="bg-ink-800 text-white">
                  <tr>{columns.map((label) => <th key={label} scope="col">{label}</th>)}</tr>
                </thead>
                <tbody>
                  {rows.map((row) => {
                    const spec = specLabel(row, title);
                    return (
                      <tr key={spec} className="border-t border-steel-100 even:bg-steel-50">
                        <th scope="row" className="font-semibold text-ink-900">{row.name || row.type}</th>
                        {!preform && <><td>{row.capacity}</td><td>{row.weight}</td></>}
                        <td>{preform ? row.neckDia + ' mm' : row.neck === '-' ? 'Ask us' : row.neck}</td>
                        <td><Link to={quotePath(choices[spec], spec)}
                          className="inline-flex py-2 font-bold text-accent-dark underline underline-offset-4"
                          aria-label={'Get a quote for ' + spec}>Quote</Link></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
      {showNote && <p className="text-sm leading-relaxed">These specifications are indicative. We confirm the neck finish, closure, order quantity and final specification in writing before production.</p>}
    </div>
  );
}

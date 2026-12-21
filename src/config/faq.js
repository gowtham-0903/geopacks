import { business } from './site.js';
import { counts } from './products.js';

export const faqs = [
  ['Where does Geopacks manufacture PET packaging?', `We manufacture PET bottles, jars and preforms on ${business.address.line1}, ${business.address.line2}, Tamil Nadu ${business.address.postalCode}, India. We have been manufacturing in the Pollachi area since ${business.foundedYear}.`],
  ['Which PET bottles and jars can I compare?', `Our catalogue lists ${counts.bottles} bottle variants from 200 ml to 2 litres, ${counts.jars} round and square jars and ${counts.preforms} preform specifications. The tables show empty weights and available neck dimensions. We also supply caps and closures.`],
  ['Can you supply my packing unit in Kerala or Tamil Nadu?', 'Yes. Tell us your town, delivery PIN and quantity per dispatch. We will check freight and timing for your route from Pollachi. For other destinations in India, please ask us to check delivery options.'],
  ['How do I check the minimum order quantity?', 'Send the product, capacity, approximate quantity and delivery location. We confirm the order minimum, price and dispatch timing for your chosen specification in the quotation.'],
  ['What should I check for food packaging?', 'Geopacks uses food-grade PET. Tell us what you pack, the fill temperature and any documentation your quality team needs. We will confirm suitability and available documents for the selected pack.'],
  ['Can Geopacks match my current bottle or jar?', 'Send a photo of the pack and closure, empty weight, capacity and neck details. We can compare standard options first and discuss a custom mould if the shape needs to change.'],
];

import { readFileSync } from 'node:fs';
import { prose } from '../ui.mjs';
const html = readFileSync(new URL('../content/termos-de-uso.html', import.meta.url), 'utf8');
export default {
  path: '/termos-de-uso/', priority: 0.2, crumb: 'Termos de Uso',
  title: 'Termos de Uso | Viskoo',
  description: 'Termos e condições de uso do site e dos serviços da Viskoo.',
  body: prose({ title: 'Termos de Uso', html }),
};

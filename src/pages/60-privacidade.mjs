import { readFileSync } from 'node:fs';
import { prose } from '../ui.mjs';
const html = readFileSync(new URL('../content/privacidade.html', import.meta.url), 'utf8');
export default {
  path: '/privacidade/', priority: 0.2, crumb: 'Política de Privacidade',
  title: 'Política de Privacidade | Viskoo',
  description: 'Como a Viskoo coleta, usa e protege dados pessoais, em conformidade com a LGPD.',
  body: prose({ title: 'Política de Privacidade', html }),
};

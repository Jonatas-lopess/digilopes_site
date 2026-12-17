import type { Conteudo } from './modelo';

/** WhatsApp link to the office; an empty message falls back to the default one. */
export const linkWhatsapp = ({ whatsapp, mensagem }: Conteudo['contato'], mensagemPropria = '') =>
  `https://wa.me/+${whatsapp}?text=${encodeURIComponent(mensagemPropria || mensagem)}`;

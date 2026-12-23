import { useLocation } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { whatsappLink } from '../data/site';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  // The contact page has its own WhatsApp link and the button would sit on the form.
  const { pathname } = useLocation();
  if (pathname === '/contact') return null;

  return (
    <aside aria-label="Quick contact">
      <a className="whatsapp-fab" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <FaWhatsapp aria-hidden="true" />
      </a>
    </aside>
  );
}

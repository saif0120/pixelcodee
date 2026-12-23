import { FaWhatsapp } from 'react-icons/fa6';
import Reveal from './Reveal';
import './ChatMockup.css';

// An illustration of an enquiry, labelled as an example. Not a real client conversation.
const SCRIPT = [
  { from: 'them', text: 'Hi Saif! I run a small restaurant. I need a website with an online menu and WhatsApp ordering.' },
  { from: 'me', text: 'Hi! Happy to help. I can build that: a responsive site, a digital menu and a WhatsApp order button.' },
  { from: 'them', text: 'That sounds perfect. How much would it cost?' },
  { from: 'me', text: 'Website packages start from ₹3,999. Pricing depends on your requirements and features.' },
  { from: 'them', text: 'Great, let’s talk.' },
  { from: 'me', text: 'Send me your menu and a few photos. I’ll share a written quote and timeline before any work begins.' },
];

export default function ChatMockup() {
  return (
    <figure className="chat">
      <div className="chat__header">
        <span className="chat__avatar"><FaWhatsapp aria-hidden="true" /></span>
        <strong>Saif Ali</strong>
        <figcaption>Example conversation</figcaption>
      </div>
      <ul className="chat__body">
        {SCRIPT.map((m, i) => (
          <Reveal as="li" key={m.text} delay={i * 110} className={`chat__bubble chat__bubble--${m.from}`}>
            <span className="sr-only">{m.from === 'me' ? 'Saif: ' : 'Client: '}</span>
            {m.text}
          </Reveal>
        ))}
      </ul>
    </figure>
  );
}

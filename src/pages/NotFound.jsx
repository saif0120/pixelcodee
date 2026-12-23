import { FiArrowLeft } from 'react-icons/fi';
import Button from '../components/Button';
import { useSEO } from '../hooks/useSEO';
import './NotFound.css';

export default function NotFound() {
  useSEO({ title: 'Page not found | PixelCodee', description: 'This page does not exist.', noindex: true });

  return (
    <div className="notfound page container">
      <p className="notfound__code" aria-hidden="true">404</p>
      <h1 className="h1">This page wandered off</h1>
      <p className="lead">The link is broken or the page has moved.</p>
      <div className="actions">
        <Button to="/" icon={<FiArrowLeft />}>Back home</Button>
        <Button to="/projects" variant="secondary">See projects</Button>
      </div>
    </div>
  );
}

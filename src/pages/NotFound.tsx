import { Button } from '../components/ui/Button';
import { useDocumentTitle } from './useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page not found — ORBIT STUDIO');
  return (
    <section className="section notfound">
      <div className="container">
        <span className="eyebrow">404</span>
        <h1 className="page-hero__title">This page is out of orbit.</h1>
        <p className="muted">The page you were looking for doesn&apos;t exist or has moved.</p>
        <Button to="/">Back to home</Button>
      </div>
    </section>
  );
}

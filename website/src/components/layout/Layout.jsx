import { SkipLink } from '../ui';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

export function Layout({ children }) {
  return (
    <div className="App">
      <SkipLink href="#main-content" />
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

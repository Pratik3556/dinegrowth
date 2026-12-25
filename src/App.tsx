import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { useScrollReveal } from './hooks/useScrollReveal';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlansPage } from './pages/PlansPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProcessPage } from './pages/ProcessPage';
import { ServicesPage } from './pages/ServicesPage';
import { RouterProvider, useRouter } from './router/RouterContext';

function AppShell() {
  const { pathname, routePath } = useRouter();
  const progressRef = useScrollReveal(pathname);

  const renderPage = () => {
    switch (routePath) {
      case '/':
        return <HomePage />;
      case '/about':
        return <AboutPage />;
      case '/services':
        return <ServicesPage />;
      case '/process':
        return <ProcessPage />;
      case '/plans':
        return <PlansPage />;
      case '/contact':
        return <ContactPage />;
      case '/privacy':
        return <PrivacyPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <>
      <div aria-hidden="true" className="scroll-progress" ref={progressRef} />
      <Header />
      <main className="wrap" id="main">
        {renderPage()}
      </main>
      <Footer />
    </>
  );
}

interface AppProps {
  initialUrl?: string;
}

export function App({ initialUrl }: AppProps) {
  return (
    <RouterProvider initialUrl={initialUrl}>
      <AppShell />
    </RouterProvider>
  );
}

export default App;

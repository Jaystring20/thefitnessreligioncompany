import { ThemeProvider } from '@/contexts/ThemeContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BottomNav from '@/components/BottomNav';
import ScrollToTop from '@/components/ScrollToTop';
import PWAInstallBanner from '@/components/PWAInstallBanner';
import PullToRefresh from '@/components/PullToRefresh';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <ThemeProvider>
      <ScrollToTop />
      <PullToRefresh>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 pb-16 md:pb-0">{children}</main>
          <Footer />
          <BottomNav />
          <PWAInstallBanner />
        </div>
      </PullToRefresh>
    </ThemeProvider>
  );
};

export default Layout;

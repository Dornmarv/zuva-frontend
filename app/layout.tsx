import './globals.css';
import StoreProvider from '@/app/store-provider'; // Import the wrapper
import CartDrawer from '@/components/layout/cart-drawer';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';

export const metadata = {
  title: 'Zuva Co.',
  description: 'Redefining African Luxury',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {/* Wrap everything in the Store Provider */}
        <StoreProvider>
          <Navbar />
          <CartDrawer />
          {children}
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
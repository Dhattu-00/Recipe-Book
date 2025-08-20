// app/layout.js
import '../styles/globals.css'; // Adjust path if needed
import Navbar from '../components/Navbar'; // Adjust path if needed

export const metadata = {
  title: 'Recipe App',
  description: 'Explore and manage your favorite recipes',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="p-4">{children}</main>
      </body>
    </html>
  );
}

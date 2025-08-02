import './globals.css';
import Navbar from '../components/Navbar';
import Layout from '../components/Layout';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>GateGuard - Entry Log System</title>
        <meta name="description" content="Professional gate entry log management for secure visitor tracking" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Layout>
          <Navbar />
          <main>{children}</main>
        </Layout>
      </body>
    </html>
  );
}
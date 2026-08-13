import "./globals.css";

export const metadata = {
  title: "Vialora | Storefront Revenue Calculator",
  description:
    "Estimate revenue and earning potential from your Vialora storefront. 40% share after processing fees, one-time $7,500 launch fee, 12-month projection.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

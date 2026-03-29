import "./globals.css";

export const metadata = {
  title: "Wishing You A Happy One Week Anniversary!",
  description: "A special surprise website filled with love, memories, and heartfelt moments just for you💕",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

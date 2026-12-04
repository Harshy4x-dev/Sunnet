import "./globals.css";

export const metadata = {
  title: "SUNNET Marketplace",
  description: "Buy, sell and advertise products, goods and services on SUNNET."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: "Professional Register Form",
  description:
    "Next.js Registration Form",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
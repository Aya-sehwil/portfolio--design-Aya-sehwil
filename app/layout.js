import "./globals.css";

export const metadata = {
  title: "آية سحويل — مصممة جرافيك",
  description:
    "آية سحويل — مصممة جرافيك من غزة. هوية بصرية، تصاميم سوشال ميديا، ومطبوعات.",
  openGraph: {
    title: "آية سحويل — مصممة جرافيك",
    description:
      "هوية بصرية، تصاميم سوشال ميديا، ومطبوعات — من غزة، فلسطين.",
    images: ["/aya.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

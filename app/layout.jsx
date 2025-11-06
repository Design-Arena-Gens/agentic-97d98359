export const metadata = {
  title: 'Home Sweet Home - Short Animated Story',
  description: 'A short animated vignette rendered in the browser.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: "Simple Portfolio",
  description: "Portfolio with Home, About, Contact",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header className="navbar">
          <div className="logo">MyPortfolio</div>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="footer">© 2025 MyPortfolio</footer>
      </body>
    </html>
  );
}

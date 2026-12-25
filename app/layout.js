import Link from "next/link";
import "./globals.css";

export const metadata = { title: "Next Practice Store" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="layout">
          <nav className="nav">
            <Link href="/">Products</Link>
            <Link href="/admin">Admin</Link>
          </nav>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}

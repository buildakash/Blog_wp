import { Link, useLocation } from "react-router-dom";
import { ReactNode } from "react";

interface PublicLayoutProps {
  children: ReactNode;
}

const PublicLayout = ({ children }: PublicLayoutProps) => {
  const location = useLocation();

  const menuItems = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/contact" },
  ];

  const isActiveRoute = (href: string) => {
    if (href === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="text-2xl font-bold text-foreground">
                MyWordPress
              </Link>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActiveRoute(item.href)
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {item.title}
                </Link>
              ))}
            </nav>

            {/* Search */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search..."
                  className="wp-input w-64 pl-10"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-muted-foreground">🔍</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Content */}
          <div className="flex-1">{children}</div>

          {/* Sidebar */}
          <aside className="w-full lg:w-80 space-y-6">
            {/* Recent Posts Widget */}
            <div className="wp-card p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Posts</h3>
              <ul className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <li key={i}>
                    <Link
                      to={`/post/${i}`}
                      className="text-sm text-primary hover:underline"
                    >
                      Sample Blog Post {i}
                    </Link>
                    <div className="text-xs text-muted-foreground mt-1">
                      January {i + 10}, 2024
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories Widget */}
            <div className="wp-card p-6">
              <h3 className="text-lg font-semibold mb-4">Categories</h3>
              <ul className="space-y-2">
                {[
                  "Technology",
                  "Design",
                  "Business",
                  "Travel",
                  "Lifestyle",
                ].map((category) => (
                  <li key={category}>
                    <Link
                      to={`/category/${category.toLowerCase()}`}
                      className="text-sm text-primary hover:underline"
                    >
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags Widget */}
            <div className="wp-card p-6">
              <h3 className="text-lg font-semibold mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "react",
                  "javascript",
                  "css",
                  "html",
                  "wordpress",
                  "design",
                  "ui",
                  "ux",
                ].map((tag) => (
                  <Link
                    key={tag}
                    to={`/tag/${tag}`}
                    className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-muted border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <p className="text-sm text-muted-foreground">
                A WordPress-inspired blog built with modern web technologies.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/about" className="text-primary hover:underline">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-primary hover:underline">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="text-primary hover:underline">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/category/technology"
                    className="text-primary hover:underline"
                  >
                    Technology
                  </Link>
                </li>
                <li>
                  <Link
                    to="/category/design"
                    className="text-primary hover:underline"
                  >
                    Design
                  </Link>
                </li>
                <li>
                  <Link
                    to="/category/business"
                    className="text-primary hover:underline"
                  >
                    Business
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-primary hover:text-primary/80">
                  📘
                </a>
                <a href="#" className="text-primary hover:text-primary/80">
                  🐦
                </a>
                <a href="#" className="text-primary hover:text-primary/80">
                  📷
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-4 text-center text-sm text-muted-foreground">
            <p>
              © 2024 MyWordPress. All rights reserved. |{" "}
              <a href="/sitemap.xml" className="text-primary hover:underline">
                Sitemap
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;

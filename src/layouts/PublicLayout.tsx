import { Outlet } from "react-router-dom";

const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Public Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">
            <h1>My App</h1>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="/" className="text-gray-700 hover:text-primary transition">
              Home
            </a>
            <a
              href="/about"
              className="text-gray-700 hover:text-primary transition"
            >
              About
            </a>
            <a
              href="/services"
              className="text-gray-700 hover:text-primary transition"
            >
              Services
            </a>
            <a
              href="/contact"
              className="text-gray-700 hover:text-primary transition"
            >
              Contact
            </a>
          </nav>
          <div className="flex items-center space-x-3">
            <a
              href="/login"
              className="text-primary hover:text-primary/80 font-medium transition"
            >
              Login
            </a>
            <a
              href="/register"
              className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded transition"
            >
              Register
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Public Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">About Us</h3>
              <p className="text-gray-400">
                We provide the best services for our customers.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="/about" className="hover:text-white transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="/services" className="hover:text-white transition">
                    Services
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="/privacy" className="hover:text-white transition">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <p className="text-gray-400">Email: info@myapp.com</p>
              <p className="text-gray-400">Phone: +123 456 7890</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-4 text-gray-400">
                <a href="#" className="hover:text-white transition">
                  Facebook
                </a>
                <a href="#" className="hover:text-white transition">
                  Twitter
                </a>
                <a href="#" className="hover:text-white transition">
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 py-4">
          <p className="text-center text-sm text-gray-400">
            &copy; 2025 My App. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;

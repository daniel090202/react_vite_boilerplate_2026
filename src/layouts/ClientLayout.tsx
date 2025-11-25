import { Outlet } from "react-router-dom";

const ClientLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Client Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">
            <h1>My App</h1>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="/" className="text-gray-700 hover:text-primary transition">
              Home
            </a>
            <a
              href="/dashboard"
              className="text-gray-700 hover:text-primary transition"
            >
              Dashboard
            </a>
            <a
              href="/profile"
              className="text-gray-700 hover:text-primary transition"
            >
              Profile
            </a>
            <a
              href="/settings"
              className="text-gray-700 hover:text-primary transition"
            >
              Settings
            </a>
          </nav>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Welcome, User</span>
            <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded transition">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Client Footer */}
      <footer className="bg-gray-800 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">About</h3>
              <p className="text-gray-400">Your trusted platform</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="/about" className="hover:text-white transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="/support" className="hover:text-white transition">
                    Support
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
              <div className="flex space-x-4 text-gray-400">
                <a href="#" className="hover:text-white transition">
                  Facebook
                </a>
                <a href="#" className="hover:text-white transition">
                  Twitter
                </a>
                <a href="#" className="hover:text-white transition">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 py-4">
          <p className="text-center text-sm text-gray-400">
            &copy; 2025 My App. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ClientLayout;

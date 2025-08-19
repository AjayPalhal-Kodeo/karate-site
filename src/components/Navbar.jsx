import { FiLogIn } from "react-icons/fi";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        {/* Logo */}
        <Link
          href="/"
          className="bg-pink-200 h-8 w-24 flex items-center justify-center font-bold text-black"
        >
          LOGO
        </Link>

        {/* Menu Links */}
        <div className="hidden md:flex space-x-8 text-sm font-medium text-black">
          <Link href="/course" className="hover:text-yellow-500">
            Courses
          </Link>
          <Link href="#" className="hover:text-yellow-500">
            About Us
          </Link>
          <Link href="#" className="hover:text-yellow-500">
            Contact Us
          </Link>

            <Link href="./booking" className="hover:text-yellow-500">
            Bookings
          </Link>

           <Link href="./" className="hover:text-yellow-500">
            Home
          </Link>
        </div>

        {/* Right Buttons */}
        <div className="flex items-center space-x-4">
          <a
            href="tel:+9178452785287"
            className="border border-black rounded-full px-4 py-1 text-sm hover:bg-gray-100"
          >
            Call Us • +91 78 452785287
          </a>

          {/* Login Button with Icon */}
          <Link
            href="/login"
            className="flex items-center gap-2 bg-yellow-400 text-white rounded-full px-4 py-1 text-sm font-medium hover:bg-yellow-500 transition"
          >
            <FiLogIn className="text-lg" />
            Student Login
          </Link>
        </div>
      </div>
    </nav>
  );
}

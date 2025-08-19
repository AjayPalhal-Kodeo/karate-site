import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-6">
      <div className="max-w-7xl mx-auto px-6 md:flex md:justify-between md:items-start">
        
        {/* Left Section */}
        <div className="flex flex-col md:flex-row md:items-start md:gap-4">
          <div className="bg-pink-200 h-12 w-24 flex items-center justify-center font-bold text-black">
            LOGO
          </div>
          <div className="text-sm text-gray-300 mt-2 md:mt-0">
            <p>Office no 733, Gera Imperium Rise,<br />
               Hinjewadi Phase 2, Pune, 411057</p>
            <p className="mt-2">info@doctorssoftwaretechnology.com</p>
            <p className="mt-1">+91 89 9445 4545</p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col md:items-end text-sm text-gray-300 mt-6 md:mt-0">
          <div className="flex gap-8">
            <div className="flex flex-col gap-2">
              <a href="#">About Us</a>
              <a href="#">Contact Us</a>
              <a href="#">FAQ</a>
            </div>
            <div className="flex flex-col gap-2">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms</a>
            </div>
          </div>
          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaWhatsapp /></a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-6 border-t border-gray-700 pt-4 text-center text-xs text-gray-400">
        @Karate | 2025 All rights reserved.
      </div>
    </footer>
  );
}

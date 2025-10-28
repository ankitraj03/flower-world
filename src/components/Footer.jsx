import React from "react";
import {
  FaXTwitter,
  FaDribbble,
  FaEnvelope,
  FaInstagram,
  FaCcMastercard,
  FaCcVisa,
  FaCcAmex,
  FaCcPaypal,
} from "react-icons/fa6";
import { IoIosSend } from "react-icons/io";

function Footer() {
  return (
    <footer className="bg-white text-gray-700 border-t border-gray-200 pt-12">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {/* Brand Info */}
        <div>
          <h2 className="text-5xl font-serif italic mb-4 text-black">Flingy</h2>
          <p className="text-sm leading-relaxed mb-6">
            Flowers symbolize purity and beauty. Each petal tells a story — a sweet message of life and love.
          </p>

          {/* Email Input */}
          <div className="flex mb-5">
            <input
              type="email"
              placeholder="Your email address..."
              className="w-full border border-gray-300 rounded-l-lg px-3 py-2 focus:outline-none focus:border-gray-500"
            />
            <button className="bg-black text-white px-4 rounded-r-lg flex items-center justify-center hover:bg-gray-800 transition">
              <IoIosSend size={18} />
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 text-xl">
            <FaXTwitter className="cursor-pointer hover:text-black transition" />
            <FaDribbble className="cursor-pointer hover:text-black transition" />
            <FaEnvelope className="cursor-pointer hover:text-black transition" />
            <FaInstagram className="cursor-pointer hover:text-black transition" />
          </div>
        </div>

        {/* Info Column */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-3">Info</h3>
          <ul className="space-y-2 text-sm">
            <li>Custom Service</li>
            <li>F.A.Q.’s</li>
            <li>Order Tracking</li>
            <li>Contact Us</li>
            <li>Events</li>
            <li>Popular</li>
          </ul>
        </div>

        {/* Services Column */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-3">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>Sitemap</li>
            <li>Privacy Policy</li>
            <li>Your Account</li>
            <li>Advanced Search</li>
            <li>Terms & Conditions</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Account Column */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-3">Account</h3>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Delivery Information</li>
            <li>Privacy Policy</li>
            <li>Discount</li>
            <li>Custom Service</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 mt-10 pt-6">
        {/* Bottom Section */}
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 text-center md:text-left">
            © Copyright 2025 | <span className="text-black font-medium">Flingy</span> by{" "}
            <span className="font-semibold">SumoTheme</span>. Powered by Shopify.
          </p>

          {/* Payment Icons */}
          <div className="flex items-center gap-4 text-2xl text-gray-600">
            <FaCcMastercard className="hover:text-black transition" />
            <FaCcAmex className="hover:text-black transition" />
            <FaCcVisa className="hover:text-black transition" />
            <FaCcPaypal className="hover:text-black transition" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

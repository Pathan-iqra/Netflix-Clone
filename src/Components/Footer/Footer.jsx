import { FaInstagram, FaTwitter, FaYoutube, FaFacebook } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-[#141414] text-gray-400 px-[4%] py-10">
      {/* Social Icons */}
      <div className="flex justify-center gap-6 mb-8">
        <a href="#" className="hover:text-white transition-colors">
          <FaInstagram size={28} />
        </a>
        <a href="#" className="hover:text-white transition-colors">
          <FaTwitter size={28} />
        </a>
        <a href="#" className="hover:text-white transition-colors">
          <FaYoutube size={28} />
        </a>
        <a href="#" className="hover:text-white transition-colors">
          <FaFacebook size={28} />
        </a>
      </div>

      {/* Links */}
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-8 text-sm">
        {[
          "Audio Description",
          "Help Centre",
          "Gift Cards",
          "Media Centre",
          "Investor Relations",
          "Jobs",
          "Terms of Use",
          "Privacy",
          "Legal Notices",
          "Cookie Preferences",
          "Corporate Information",
          "Contact Us",
        ].map((link, index) => (
          <li key={index} className="hover:underline cursor-pointer">
            {link}
          </li>
        ))}
      </ul>

      {/* Language Selector (Optional Netflix-style) */}
      <div className="flex justify-center mb-6">
        <select className="bg-[#141414] border border-gray-600 text-gray-400 px-4 py-2 rounded-sm focus:outline-none focus:ring-1 focus:ring-gray-500">
          <option>English</option>
          <option>Español</option>
          <option>Français</option>
        </select>
      </div>

      {/* Copyright */}
      <p className="text-center text-gray-500 text-xs">
        © 1997-2023 Netflix, Inc.
      </p>
    </footer>
  );
};

export default Footer;

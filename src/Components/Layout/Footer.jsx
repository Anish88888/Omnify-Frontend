import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-purple-800 to-indigo-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Personal Info */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-4">Anish Kumar</h3>
            <div className="flex items-center justify-center md:justify-start mb-2">
              <FaEnvelope className="mr-2" />
              <a
                href="mailto:anishkumar5080@gmail.com"
                className="hover:text-purple-300 transition-colors"
              >
                anishkumar5080@gmail.com
              </a>
            </div>
            <div className="flex items-center justify-center md:justify-start">
              <FaPhone className="mr-2" />
              <a
                href="tel:+918271093372"
                className="hover:text-purple-300 transition-colors"
              >
                +91 8271093372
              </a>
            </div>
          </div>

          {/* Social Media */}
          <div className="text-center">
            <h3 className="text-xl font-bold mb-4">Connect With Me</h3>
            <div className="flex justify-center space-x-6">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-blue-400 transition-colors"
              >
                <FaFacebook />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-pink-500 transition-colors"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/918271093372"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-green-400 transition-colors"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="mb-2">
              &copy; {new Date().getFullYear()} Blog Application. All rights
              reserved.
            </p>
            <p className="text-sm text-gray-300">
              Built with React.js and Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

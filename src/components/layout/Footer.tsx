import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Happy & Healthy
            </h3>
            <p className="text-gray-600 mb-4">
              Pediatrics and Infectious Diseases Centre
            </p>
            <div className="space-y-2">
              <a
                href="tel:+917435030082"
                className="flex items-center text-gray-600 hover:text-primary-dark"
              >
                <Phone size={18} className="mr-2" />
                +91 7435030082
              </a>
              <a
                href="mailto:drmanu.happyandhealthy@gmail.com"
                className="flex items-center text-gray-600 hover:text-primary-dark"
              >
                <Mail size={18} className="mr-2" />
                drmanu.happyandhealthy@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#services"
                  className="text-gray-600 hover:text-primary-dark"
                >
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-600 hover:text-primary-dark">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-600 hover:text-primary-dark"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Location</h3>
            <p className="flex items-start text-gray-600">
              <MapPin size={18} className="mr-2 mt-1 flex-shrink-0" />
              1st Floor, 10 Rajpath Row House, Judges Bunglow Rd, Bodakdev,
              Ahmedabad, Gujarat 380054
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center text-gray-600">
          <p>
            © {new Date().getFullYear()} Happy & Healthy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
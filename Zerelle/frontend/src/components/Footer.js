import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Instagram, Twitter, Facebook, Mail, Phone } from 'lucide-react';

// Translation object for internationalization
const t = {
  brandName: 'Zerelle',
  tagline: 'AI-powered personalized skincare recommendations for your unique skin journey. Discover products that truly work for you.',
  company: 'Company',
  support: 'Support',
  legal: 'Legal',
  aboutUs: 'About Us',
  ourStory: 'Our Story',
  careers: 'Careers',
  press: 'Press',
  helpCenter: 'Help Center',
  contactUs: 'Contact Us',
  shippingInfo: 'Shipping Info',
  returns: 'Returns',
  privacyPolicy: 'Privacy Policy',
  termsOfService: 'Terms of Service',
  cookiePolicy: 'Cookie Policy',
  allRightsReserved: 'All rights reserved.',
  instagram: 'Instagram',
  twitter: 'Twitter',
  facebook: 'Facebook'
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: t.aboutUs, path: '/about' },
      { name: t.ourStory, path: '/story' },
      { name: t.careers, path: '/careers' },
      { name: t.press, path: '/press' },
    ],
    support: [
      { name: t.helpCenter, path: '/help' },
      { name: t.contactUs, path: '/contact' },
      { name: t.shippingInfo, path: '/shipping' },
      { name: t.returns, path: '/returns' },
    ],
    legal: [
      { name: t.privacyPolicy, path: '/privacy' },
      { name: t.termsOfService, path: '/terms' },
      { name: t.cookiePolicy, path: '/cookies' },
    ],
  };

  const socialLinks = [
    { name: t.instagram, icon: Instagram, url: 'https://instagram.com/zerelle' },
    { name: t.twitter, icon: Twitter, url: 'https://twitter.com/zerelle' },
    { name: t.facebook, icon: Facebook, url: 'https://facebook.com/zerelle' },
  ];

  return (
    <footer className="bg-zerelle-coffee text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-2 mb-4"
            >
              <Sparkles className="h-8 w-8 text-zerelle-tortilla" />
              <span className="text-2xl font-serif font-semibold">{t.brandName}</span>
            </motion.div>
            <p className="text-zerelle-tortilla-light mb-6 leading-relaxed">
              {t.tagline}
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-zerelle-tortilla-light">
                <Mail className="h-4 w-4" />
                <span className="text-sm">hello@zerelle.com</span>
              </div>
              <div className="flex items-center space-x-2 text-zerelle-tortilla-light">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-zerelle-tortilla">{t.company}</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-zerelle-tortilla-light hover:text-zerelle-tortilla transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-zerelle-tortilla">{t.support}</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-zerelle-tortilla-light hover:text-zerelle-tortilla transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-zerelle-tortilla">{t.legal}</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-zerelle-tortilla-light hover:text-zerelle-tortilla transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-zerelle-coffee-light mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-zerelle-tortilla-light text-sm">
              © {currentYear} {t.brandName}. {t.allRightsReserved}
            </p>
            
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-zerelle-tortilla-light hover:text-zerelle-tortilla transition-colors duration-200"
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
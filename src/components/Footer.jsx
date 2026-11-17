import React from 'react'
import { Link } from 'react-router-dom'
import imhologo from '../../assets/images/imho-logo.png'
import {
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaInstagram
} from "react-icons/fa";

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-max section-padding">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo + Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-1">
                <img src={imhologo} alt="IMHO" className="object-contain" />
              </div>
              <div>
                <h3 className="text-lg font-bold">IMHO-UK</h3>
                <p className="text-xs text-gray-400">
                  International Medical Health Organization
                </p>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed">
              Through collaboration and compassion, we create lasting impact and inspire positive change worldwide.
            </p>

            <div className="mt-4 text-xs text-gray-500 space-y-1">
              <p>Registered Charity No: 1211442</p>
              <p>Company No: 07437265</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { name: "Who we are", path: "/about" },
                { name: "News and Updates", path: "/news" },
                { name: "Get Involved", path: "/get-involved" },
                { name: "Contact Us", path: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    onClick={scrollToTop}
                    className="text-gray-400 hover:text-white transition"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}

              <li>
                <a
                  href="https://www.imhocanada.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white"
                >
                  IMHO Canada
                </a>
              </li>
              <li>
                <a
                  href="https://theimho.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white"
                >
                  IMHO USA
                </a>
              </li>
            </ul>
          </div>

          {/* Our Work */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Work</h4>
            <ul className="space-y-2 text-sm">
              <li><Link className="text-gray-400 hover:text-white" to="/projects/medical" onClick={scrollToTop}>Frontline Medical Support</Link></li>
              <li><Link className="text-gray-400 hover:text-white" to="/projects/education" onClick={scrollToTop}>Educational Programmes</Link></li>
              <li><Link className="text-gray-400 hover:text-white" to="/projects/health" onClick={scrollToTop}>Community Health Programme</Link></li>
              {/* <li><Link className="text-gray-400 hover:text-white" to="/projects" onClick={scrollToTop}>Public Health Support</Link></li> */}
            </ul>
          </div>

          {/* Contact / Partnership */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Partnership</h4>

            <div className="space-y-3 text-sm text-gray-400">

              <a href="#" className="block hover:text-white transition">
                Partnership Agreement Form
              </a>

              <a href="#" className="block hover:text-white transition">
                Request Collaboration
              </a>
            </div>

            {/* Social */}
            <div className="mt-6">
              <h5 className="text-sm font-semibold mb-3">Follow Us</h5>

              <div className="flex gap-3">
                {[
                  { icon: <FaFacebookF />, link: "https://www.facebook.com/share/19oE8nLYtV/" },
                  { icon: <FaLinkedinIn />, link: "https://www.linkedin.com/in/imho-uk-5394bb381" },
                  { icon: <FaInstagram />, link: "https://www.instagram.com/imho_co_uk" },
                  { icon: <FaWhatsapp />, link: "https://wa.me/447775811232" },
                ].map((s, i) => (
                  <a
                    key={i}
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-white hover:text-black transition"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-3">

          <p>
            © 2024 IMHO-UK. All rights reserved.
            <span className="text-primary-400 ml-2 font-semibold">
              v1.1 | Updated: 10 Nov 2026
            </span>
          </p>

          <div className="flex gap-6">
            <Link className="hover:text-white" to="/admin/login">Admin</Link>
          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer

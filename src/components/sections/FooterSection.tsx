import { Github, Instagram, Linkedin, Twitter, Mail, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, url: "https://github.com/manushavihanga", label: "GitHub" },
    { icon: Linkedin, url: "https://www.linkedin.com/in/vihanga-senevirathna-067b08271/", label: "LinkedIn" },
    { icon: Twitter, url: "https://twitter.com", label: "Twitter" },
    { icon: Instagram, url: "https://instagram.com", label: "Instagram" },
  ];

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
  ];

  const contactInfo = [
    { icon: Mail, text: "vihangasena336@gmail.com", href: "mailto:vihangasena336@gmail.com" },
    { icon: Phone, text: "+94-764689602", href: "tel:+94764689602" },
  ];

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800">
      {/* Background Gradient Blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden opacity-30">
        <div className="absolute w-96 h-96 -bottom-40 -left-40 bg-cyan-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute w-96 h-96 -bottom-40 -right-40 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="max-w-8xl mx-auto px-6 lg:px-40 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Vihanga Senavirathna
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Software Engineer specializing in modern technologies.
              Building digital experiences that make a difference.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 lg:pl-8">
            <h4 className="text-slate-200 font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-slate-200 font-semibold text-lg">Contact</h4>
            <ul className="space-y-3">
              {contactInfo.map((contact, index) => {
                const IconComponent = contact.icon;
                return (
                  <li key={index}>
                    <a
                      href={contact.href}
                      className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 transition-colors duration-300 text-sm group"
                    >
                      <IconComponent className="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="break-all">{contact.text}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="text-slate-200 font-semibold text-lg">Social</h4>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-slate-800/50 border border-slate-700 rounded-lg flex items-center justify-center text-slate-400 hover:border-cyan-500/50 hover:bg-slate-800 hover:text-cyan-400 hover:scale-110 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {currentYear} Vihanga Senavirathna. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
    </footer>
  );
}
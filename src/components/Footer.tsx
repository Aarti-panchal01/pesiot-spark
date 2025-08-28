import { Button } from "@/components/ui/button";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import iotLogo from "@/assets/iot-logo.png";

const Footer = () => {
  const quickLinks = [
    { href: "#about", label: "About Us" },
    { href: "#courses", label: "Courses" },
    { href: "#projects", label: "Projects" },
    { href: "#team", label: "Team" }
  ];

  const researchLinks = [
    { href: "#publications", label: "Publications" },
    { href: "#research-grants", label: "Research Grants" },
    { href: "https://research.pes.edu", label: "PES Research", external: true },
    { href: "https://pes.edu", label: "PES University", external: true }
  ];

  return (
    <footer className="bg-tech-navy text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img 
                src={iotLogo} 
                alt="IoT Maker's Space" 
                className="h-16 w-auto"
              />
              <div>
                <h3 className="text-xl font-bold">IoT Maker's Space</h3>
                <p className="text-sm text-gray-300 uppercase tracking-wider">PES University</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed text-sm">
              Center of Excellence for IoT research, sensor design, and wireless communication systems. Innovate, Prototype, Launch!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-tech-green-light">Quick Links</h4>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <div key={link.href}>
                  <Button
                    variant="link"
                    className="p-0 h-auto text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300 justify-start"
                    onClick={() => {
                      const element = document.querySelector(link.href);
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {link.label}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Research Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-tech-green-light">Research</h4>
            <div className="space-y-3">
              {researchLinks.map((link) => (
                <div key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300 text-sm"
                    >
                      {link.label}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <Button
                      variant="link"
                      className="p-0 h-auto text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300 justify-start"
                      onClick={() => {
                        const element = document.querySelector(link.href);
                        element?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      {link.label}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-tech-green-light">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-tech-green-light mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-300">
                  <p>PES University</p>
                  <p>Electronics City Campus</p>
                  <p>Bangalore, Karnataka 560100</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-tech-green-light flex-shrink-0" />
                <a 
                  href="mailto:stantry@pes.edu" 
                  className="text-sm text-gray-300 hover:text-white transition-colors duration-300"
                >
                  stantry@pes.edu
                </a>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-tech-green-light flex-shrink-0" />
                <a 
                  href="tel:8026721983" 
                  className="text-sm text-gray-300 hover:text-white transition-colors duration-300"
                >
                  +91-80-2672-1983
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              © 2024 IoT Maker's Space, PES University. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>Built with ❤️ for Innovation</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
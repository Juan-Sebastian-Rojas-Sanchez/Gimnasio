import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import { Separator } from './ui/separator';

export function Footer() {
  const quickLinks = [
    { name: 'Inicio', href: '#home' },
    { name: 'Planes', href: '#plans' },
    { name: 'Clases', href: '#classes' },
    { name: 'Entrenadores', href: '#trainers' },
    { name: 'Contacto', href: '#contact' }
  ];

  const services = [
    'Entrenamiento Personal',
    'Clases Grupales',
    'Nutrición Deportiva',
    'Análisis Corporal',
    'Rehabilitación',
    'Yoga & Pilates'
  ];

  const schedule = [
    { day: 'Lunes - Viernes', hours: '6:00 - 23:00' },
    { day: 'Sábados', hours: '8:00 - 22:00' },
    { day: 'Domingos', hours: '9:00 - 20:00' },
    { day: 'Festivos', hours: '10:00 - 18:00' }
  ];

  return (
    <footer id="contact" className="bg-black border-t border-gray-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">
                Black<span className="text-primary">Digital</span>
              </h2>
              <p className="text-gray-400 leading-relaxed">
                Tu gimnasio de confianza donde transformamos vidas a través del fitness. 
                Únete a nuestra comunidad y descubre tu máximo potencial.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">Dirección</p>
                  <p className="text-gray-400 text-sm">
                    Carrera 11 # 93-67<br />
                    Bogotá, Colombia
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">Teléfono</p>
                  <p className="text-gray-400 text-sm">+57 1 234 5678</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">Email</p>
                  <p className="text-gray-400 text-sm">info@blackdigital.co</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="text-lg font-bold text-white mb-4 mt-8">Servicios</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-gray-400 text-sm">
                  • {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Schedule */}
          <div>
            <div className="flex items-center mb-6">
              <Clock className="h-5 w-5 text-primary mr-2" />
              <h3 className="text-lg font-bold text-white">Horarios</h3>
            </div>
            <div className="space-y-3">
              {schedule.map((item) => (
                <div key={item.day} className="flex justify-between">
                  <span className="text-gray-400 text-sm">{item.day}</span>
                  <span className="text-white text-sm font-medium">{item.hours}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-gray-900 rounded-lg border border-gray-800">
              <h4 className="text-white font-medium mb-2">Acceso 24/7</h4>
              <p className="text-gray-400 text-sm">
                Los miembros Premium tienen acceso completo las 24 horas, 
                los 7 días de la semana.
              </p>
            </div>
          </div>

          {/* Social Media & Newsletter */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Síguenos</h3>
            
            {/* Social Icons */}
            <div className="flex space-x-4 mb-8">
              <a 
                href="https://instagram.com/blackdigital" 
                className="bg-gray-800 hover:bg-primary text-white p-3 rounded-full transition-colors duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://facebook.com/blackdigital" 
                className="bg-gray-800 hover:bg-primary text-white p-3 rounded-full transition-colors duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://twitter.com/blackdigital" 
                className="bg-gray-800 hover:bg-primary text-white p-3 rounded-full transition-colors duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="https://youtube.com/blackdigital" 
                className="bg-gray-800 hover:bg-primary text-white p-3 rounded-full transition-colors duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>

            {/* Newsletter */}
            <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
              <h4 className="text-white font-medium mb-3">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-4">
                Recibe tips de entrenamiento, ofertas exclusivas y novedades.
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Tu email"
                  className="w-full bg-gray-800 border border-gray-700 rounded-md px-4 py-2 text-white placeholder-gray-400 focus:border-primary focus:outline-none text-sm"
                />
                <button className="w-full bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                  Suscribirse
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-800" />

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-400 text-sm">
            © 2024 BlackDigital. Todos los derechos reservados.
          </div>
          
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-200">
              Política de Privacidad
            </a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-200">
              Términos y Condiciones
            </a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-200">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
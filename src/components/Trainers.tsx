import { Instagram, Linkedin, Twitter } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Trainers() {
  const trainers = [
    {
      name: 'María Fernanda Rodríguez',
      specialty: 'Entrenamiento Funcional & CrossFit',
      image: 'https://images.unsplash.com/photo-1529516548873-9ce57c8f155e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5lciUyMHdvbWFufGVufDF8fHx8MTc1ODY4NTk0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      experience: '8 años',
      certifications: ['CrossFit Level 3', 'Nutrición Deportiva'],
      description: 'Especialista en transformación corporal y atleta competitiva de CrossFit.',
      social: {
        instagram: '@maria_blackdigital',
        linkedin: 'maria-rodriguez-trainer',
        twitter: '@maria_fit'
      }
    },
    {
      name: 'Carlos Andrés Moreno',
      specialty: 'Fuerza & Hipertrofia',
      image: 'https://images.unsplash.com/photo-1704223523169-52feeed90365?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZml0bmVzcyUyMHRyYWluZXJ8ZW58MXx8fHwxNzU4Njg1OTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      experience: '10 años',
      certifications: ['NSCA-CSCS', 'Powerlifting Coach'],
      description: 'Ex-competidor de powerlifting especializado en desarrollo de fuerza máxima.',
      social: {
        instagram: '@carlos_strength',
        linkedin: 'carlos-moreno-trainer',
        twitter: '@carlos_power'
      }
    },
    {
      name: 'Ana Lucía Vargas',
      specialty: 'Yoga & Movilidad',
      image: 'https://images.unsplash.com/photo-1643142313816-0d9c86c49f91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRyYWluZXIlMjBmaXRuZXNzfGVufDF8fHx8MTc1ODY4NDI5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      experience: '6 años',
      certifications: ['RYT-500', 'Pilates Instructor'],
      description: 'Instructora certificada de yoga con enfoque en rehabilitación y bienestar.',
      social: {
        instagram: '@ana_yoga',
        linkedin: 'ana-vargas-yoga',
        twitter: '@ana_wellness'
      }
    },
    {
      name: 'David Santiago Herrera',
      specialty: 'Boxeo & Acondicionamiento',
      image: 'https://images.unsplash.com/photo-1643142313816-0d9c86c49f91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRyYWluZXIlMjBmaXRuZXNzfGVufDF8fHx8MTc1ODY4NDI5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      experience: '12 años',
      certifications: ['Boxing Coach', 'HIIT Specialist'],
      description: 'Ex-boxeador profesional especializado en deportes de combate y cardio.',
      social: {
        instagram: '@david_boxing',
        linkedin: 'david-herrera-boxing',
        twitter: '@david_fight'
      }
    }
  ];

  return (
    <section id="trainers" className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Nuestros <span className="text-primary">Entrenadores</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Conoce a nuestro equipo de profesionales certificados. 
            Cada uno especializado en diferentes áreas para ayudarte a alcanzar tus objetivos.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <Card 
              key={trainer.name}
              className="bg-card border-gray-800 hover:border-primary/50 transition-all duration-300 group hover:scale-105"
            >
              <CardContent className="p-6">
                {/* Profile Image */}
                <div className="relative mb-6">
                  <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-gray-800 group-hover:border-primary/50 transition-colors duration-300">
                    <ImageWithFallback
                      src={trainer.image}
                      alt={trainer.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Experience Badge */}
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-white px-3 py-1">
                      {trainer.experience}
                    </Badge>
                  </div>
                </div>

                {/* Trainer Info */}
                <div className="text-center space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">
                      {trainer.name}
                    </h3>
                    <p className="text-primary text-sm font-medium">
                      {trainer.specialty}
                    </p>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {trainer.description}
                  </p>

                  {/* Certifications */}
                  <div className="space-y-2">
                    <p className="text-xs text-gray-500 font-medium">Certificaciones</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {trainer.certifications.map((cert, certIndex) => (
                        <Badge 
                          key={certIndex}
                          variant="outline"
                          className="text-xs border-gray-700 text-gray-300"
                        >
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex justify-center space-x-4 pt-4 border-t border-gray-800">
                    <a 
                      href={`https://instagram.com/${trainer.social.instagram}`}
                      className="text-gray-400 hover:text-primary transition-colors duration-200"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a 
                      href={`https://linkedin.com/in/${trainer.social.linkedin}`}
                      className="text-gray-400 hover:text-primary transition-colors duration-200"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a 
                      href={`https://twitter.com/${trainer.social.twitter}`}
                      className="text-gray-400 hover:text-primary transition-colors duration-200"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Twitter className="h-5 w-5" />
                    </a>
                  </div>

                  {/* Book Session Button */}
                  <button className="w-full bg-gray-800 hover:bg-primary text-white py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200 mt-4">
                    Reservar Sesión
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              ¿Necesitas ayuda personalizada?
            </h3>
            <p className="text-gray-400 mb-6">
              Agenda una consulta gratuita con uno de nuestros entrenadores 
              para crear un plan personalizado que se adapte a tus objetivos.
            </p>
            <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-md font-medium transition-colors duration-200">
              Consulta Gratuita
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
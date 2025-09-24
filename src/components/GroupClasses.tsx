import { Clock, Users, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function GroupClasses() {
  const classes = [
    {
      name: 'CrossFit',
      image: 'https://images.unsplash.com/photo-1609265490702-78689c867e36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9zc2ZpdCUyMHRyYWluaW5nJTIwZ3ltfGVufDF8fHx8MTc1ODY0NDAzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Entrenamiento funcional de alta intensidad',
      duration: '60 min',
      capacity: '12 personas',
      schedule: 'Lun-Vie 7:00, 18:00',
      difficulty: 'Alto',
      color: 'bg-red-500'
    },
    {
      name: 'Spinning',
      image: 'https://images.unsplash.com/photo-1591741535018-d042766c62eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlubmluZyUyMGJpa2UlMjBmaXRuZXNzfGVufDF8fHx8MTc1ODY4NTk0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Cardio intenso con música motivadora',
      duration: '45 min',
      capacity: '20 personas',
      schedule: 'Mar-Jue 6:30, 19:30',
      difficulty: 'Medio',
      color: 'bg-blue-500'
    },
    {
      name: 'Yoga',
      image: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwZml0bmVzcyUyMGNsYXNzfGVufDF8fHx8MTc1ODY4NTk0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Flexibilidad, equilibrio y relajación',
      duration: '50 min',
      capacity: '15 personas',
      schedule: 'Lun-Mie-Vie 8:00, 20:00',
      difficulty: 'Bajo',
      color: 'bg-green-500'
    },
    {
      name: 'Boxeo',
      image: 'https://images.unsplash.com/photo-1570456717698-41ac2f7157bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjB0cmFpbmluZyUyMGd5bXxlbnwxfHx8fDE3NTg1OTQzNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Técnica, fuerza y cardio combinados',
      duration: '55 min',
      capacity: '10 personas',
      schedule: 'Mar-Jue-Sab 17:00',
      difficulty: 'Alto',
      color: 'bg-yellow-500'
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Bajo':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Medio':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Alto':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <section id="classes" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Clases <span className="text-primary">Grupales</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Entrena en comunidad con nuestras clases especializadas. 
            Desde principiantes hasta atletas avanzados, tenemos la clase perfecta para ti.
          </p>
        </div>

        {/* Classes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {classes.map((classItem, index) => (
            <Card 
              key={classItem.name}
              className="bg-card border-gray-800 hover:border-primary/50 transition-all duration-300 group hover:scale-105 overflow-hidden"
            >
              <CardHeader className="p-0">
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={classItem.image}
                    alt={classItem.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
                  
                  {/* Difficulty Badge */}
                  <div className="absolute top-3 right-3">
                    <Badge 
                      variant="outline" 
                      className={`${getDifficultyColor(classItem.difficulty)} backdrop-blur-sm`}
                    >
                      {classItem.difficulty}
                    </Badge>
                  </div>

                  {/* Class Name Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <h3 className="text-xl font-bold text-white">{classItem.name}</h3>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6 space-y-4">
                <p className="text-gray-400 text-sm">{classItem.description}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-300">
                    <Clock className="h-4 w-4 text-primary mr-2" />
                    <span>{classItem.duration}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-300">
                    <Users className="h-4 w-4 text-primary mr-2" />
                    <span>{classItem.capacity}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-300">
                    <Calendar className="h-4 w-4 text-primary mr-2" />
                    <span>{classItem.schedule}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-800">
                  <button className="w-full bg-gray-800 hover:bg-primary text-white py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200">
                    Reservar Clase
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              ¿Primera vez en BlackDigital?
            </h3>
            <p className="text-gray-400 mb-6">
              Obtén una clase grupal gratuita al registrarte. 
              ¡Descubre cuál es tu favorita!
            </p>
            <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-md font-medium transition-colors duration-200">
              Clase Gratis
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
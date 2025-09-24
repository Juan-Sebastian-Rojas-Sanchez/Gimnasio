import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Laura Carolina Gómez',
      age: 28,
      occupation: 'Diseñadora Gráfica',
      image: 'https://images.unsplash.com/photo-1529516548873-9ce57c8f155e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5lciUyMHdvbWFufGVufDF8fHx8MTc1ODY4NTk0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 5,
      quote: 'BlackDigital cambió completamente mi vida. En 6 meses perdí 15kg y gané una confianza que nunca pensé que tendría. Los entrenadores son increíbles y siempre me motivaron a dar lo mejor de mí.',
      result: 'Perdió 15kg en 6 meses',
      plan: 'Plan Intermedio'
    },
    {
      name: 'Miguel Ángel Jiménez',
      age: 35,
      occupation: 'Ingeniero de Software',
      image: 'https://images.unsplash.com/photo-1704223523169-52feeed90365?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZml0bmVzcyUyMHRyYWluZXJ8ZW58MXx8fHwxNzU4Njg1OTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 5,
      quote: 'Después de años de vida sedentaria, BlackDigital me ayudó a recuperar mi forma física. Las clases de CrossFit son adictivas y la comunidad es como una familia. ¡Ya no puedo vivir sin este gimnasio!',
      result: 'Ganó 8kg de músculo',
      plan: 'Plan Premium'
    },
    {
      name: 'Carmen Alejandra Restrepo',
      age: 42,
      occupation: 'Directora de Marketing',
      image: 'https://images.unsplash.com/photo-1643142313816-0d9c86c49f91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRyYWluZXIlMjBmaXRuZXNzfGVufDF8fHx8MTc1ODY4NDI5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 5,
      quote: 'Lo que más me gusta de BlackDigital es la flexibilidad de horarios y la calidad de las instalaciones. Después de un día estresante en el trabajo, las clases de yoga me ayudan a desconectar completamente.',
      result: 'Mejoró flexibilidad 80%',
      plan: 'Plan Básico'
    },
    {
      name: 'Javier Esteban Torres',
      age: 29,
      occupation: 'Fisioterapeuta',
      image: 'https://images.unsplash.com/photo-1704223523169-52feeed90365?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZml0bmVzcyUyMHRyYWluZXJ8ZW58MXx8fHwxNzU4Njg1OTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 5,
      quote: 'Como profesional de la salud, puedo decir que BlackDigital tiene los estándares más altos. El enfoque en la técnica correcta y la prevención de lesiones es excepcional. Recomiendo este gym a todos mis pacientes.',
      result: 'Aumentó fuerza 120%',
      plan: 'Plan Premium'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Historias de <span className="text-primary">Transformación</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Descubre cómo nuestros miembros han transformado sus vidas con BlackDigital. 
            Sus resultados hablan por sí solos.
          </p>
        </div>

        {/* Main Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2">
                {/* Image Section */}
                <div className="relative h-80 md:h-96">
                  <ImageWithFallback
                    src={currentTestimonial.image}
                    alt={currentTestimonial.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  
                  {/* Quote Icon */}
                  <div className="absolute top-6 left-6">
                    <div className="bg-primary/20 backdrop-blur-sm rounded-full p-3">
                      <Quote className="h-6 w-6 text-primary" />
                    </div>
                  </div>

                  {/* Result Badge */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-black/80 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-primary font-medium text-sm">
                        {currentTestimonial.result}
                      </p>
                      <p className="text-gray-300 text-xs">
                        {currentTestimonial.plan}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  {/* Stars */}
                  <div className="flex mb-6">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-lg text-gray-300 mb-8 leading-relaxed italic">
                    "{currentTestimonial.quote}"
                  </blockquote>

                  {/* Author Info */}
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-white">
                      {currentTestimonial.name}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {currentTestimonial.occupation}, {currentTestimonial.age} años
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/80 hover:bg-primary text-white p-3 rounded-full transition-colors duration-200 backdrop-blur-sm"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/80 hover:bg-primary text-white p-3 rounded-full transition-colors duration-200 backdrop-blur-sm"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                index === currentIndex ? 'bg-primary' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>

        {/* Additional Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {testimonials.filter((_, index) => index !== currentIndex).slice(0, 3).map((testimonial, index) => (
            <Card key={testimonial.name} className="bg-gray-900 border-gray-800 hover:border-primary/50 transition-colors duration-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{testimonial.name}</h4>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-400 text-sm italic">
                  "{testimonial.quote.substring(0, 100)}..."
                </p>
                <p className="text-primary text-xs mt-3 font-medium">
                  {testimonial.result}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
import { Check, Crown, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

export function PricingPlans() {
  const plans = [
    {
      name: 'Básico',
      price: '120.000',
      period: '/mes',
      description: 'Perfecto para empezar tu journey fitness',
      icon: <Zap className="h-6 w-6" />,
      features: [
        'Acceso completo al gimnasio',
        'Uso de equipos básicos',
        'Duchas y vestuarios',
        'App móvil BlackDigital',
        'Plan de entrenamiento básico'
      ],
      buttonText: 'Comenzar Básico',
      popular: false
    },
    {
      name: 'Intermedio',
      price: '200.000',
      period: '/mes',
      description: 'La opción más popular para resultados óptimos',
      icon: <Crown className="h-6 w-6" />,
      features: [
        'Todo lo del plan Básico',
        'Clases grupales ilimitadas',
        '2 sesiones con entrenador personal',
        'Acceso a zona funcional',
        'Análisis corporal mensual',
        'Nutricionista online'
      ],
      buttonText: 'Comenzar Intermedio',
      popular: true
    },
    {
      name: 'Premium',
      price: '320.000',
      period: '/mes',
      description: 'La experiencia completa para atletas serios',
      icon: <Crown className="h-6 w-6" />,
      features: [
        'Todo lo del plan Intermedio',
        'Entrenador personal ilimitado',
        'Plan nutricional personalizado',
        'Acceso VIP 24/7',
        'Sauna y áreas de recuperación',
        'Invitados (2 por mes)',
        'Parking gratuito'
      ],
      buttonText: 'Comenzar Premium',
      popular: false
    }
  ];

  return (
    <section id="plans" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Elige tu <span className="text-primary">Plan Perfecto</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Planes flexibles diseñados para adaptarse a tus objetivos y estilo de vida. 
            Sin permanencia, cancela cuando quieras.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={plan.name} 
              className={`relative bg-card border-gray-800 hover:border-primary/50 transition-all duration-300 hover:scale-105 ${
                plan.popular ? 'border-primary shadow-lg shadow-primary/20' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-white px-6 py-1">
                    Más Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${
                  plan.popular ? 'bg-primary/20 text-primary' : 'bg-gray-800 text-gray-400'
                }`}>
                  {plan.icon}
                </div>
                <CardTitle className="text-2xl font-bold text-white mb-2">
                  {plan.name}
                </CardTitle>
                <p className="text-gray-400 text-sm mb-6">
                  {plan.description}
                </p>
                <div className="space-y-2">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-white">${plan.price}</span>
                    <span className="text-gray-400 ml-1">{plan.period}</span>
                  </div>
                  <p className="text-xs text-gray-500">Sin compromiso de permanencia</p>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full py-3 ${
                    plan.popular 
                      ? 'bg-primary hover:bg-primary/90 text-white' 
                      : 'bg-gray-800 hover:bg-gray-700 text-white border border-gray-700'
                  }`}
                >
                  {plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center bg-green-900/20 border border-green-800 rounded-full px-6 py-3">
            <Check className="h-5 w-5 text-green-400 mr-2" />
            <span className="text-green-400 font-medium">
              Garantía de satisfacción de 30 días o te devolvemos tu dinero
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
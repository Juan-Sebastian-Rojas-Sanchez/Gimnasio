import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PricingPlans } from './components/PricingPlans';
import { GroupClasses } from './components/GroupClasses';
import { Trainers } from './components/Trainers';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        <Hero />
        <PricingPlans />
        <GroupClasses />
        <Trainers />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
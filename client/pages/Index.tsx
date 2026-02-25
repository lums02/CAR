import React from 'react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Sparkles, Clock, Award, Shield } from 'lucide-react';

const services = [
  {
    id: 'exterior',
    title: 'Nettoyage Extérieur/LAUCLASS EKUMU ',
    description: 'Lavage complet et lustrage de votre véhicule',
    image: 'https://images.pexels.com/photos/31104041/pexels-photo-31104041.png',
    color: 'bg-blue-50',
  },
  {
    id: 'interior',
    title: 'Nettoyage Intérieur',
    description: 'Intérieur impeccable pour votre confort',
    image: 'https://images.pexels.com/photos/14533601/pexels-photo-14533601.jpeg',
    color: 'bg-purple-50',
  },
  {
    id: 'complete',
    title: 'Forfait Complet',
    description: 'Solution tout-en-un complète et efficace',
    image: 'https://images.pexels.com/photos/31104041/pexels-photo-31104041.png',
    color: 'bg-amber-50',
  },
];

const benefits = [
  {
    title: 'Rapide & Efficace',
    description: 'Nettoyage professionnel en moins de 2 heures',
    icon: Clock,
  },
  {
    title: 'Professionnel',
    description: 'Équipe certifiée et expérimentée',
    icon: Award,
  },
  {
    title: 'Qualité Garantie',
    description: 'Satisfaction client 100% garantie',
    icon: Shield,
  },
  {
    title: 'Tarifs Compétitifs',
    description: 'Meilleur rapport qualité-prix du marché',
    icon: Sparkles,
  },
];

export default function Index() {
  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[700px] bg-gradient-to-br from-primary via-blue-900 to-primary text-white flex items-center overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-32 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Nettoyage Professionnel de Véhicules
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">
                Donnez à votre voiture l'éclat qu'elle mérite avec nos services de nettoyage premium. Rapide, professionnel, et garantissant votre satisfaction.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/booking" className="btn-primary">
                  Réserver Maintenant
                </Link>
                <Link
                  to="/services"
                  className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg font-semibold transition-colors border border-white/30"
                >
                  Voir nos Services
                </Link>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="w-full max-w-md h-96 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl backdrop-blur flex items-center justify-center border border-white/20">
                <span className="text-9xl">✨</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="section-padding bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Nos Catégories de Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explorez notre gamme complète de services de nettoyage adaptés à tous vos besoins
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link key={service.id} to="/services">
                <div className="rounded-2xl overflow-hidden h-full hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-2 bg-white border border-border">
                  <div className="h-64 overflow-hidden bg-gray-200">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-primary mb-2">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Pourquoi Nous Choisir ?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez ce qui nous rend différents
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, idx) => {
              const IconComponent = benefit.icon;
              return (
                <div
                  key={idx}
                  className="service-card text-center hover:-translate-y-1"
                >
                  <div className="bg-accent/10 w-14 h-14 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="text-accent" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action Section j */}
      <section className="section-padding bg-gradient-to-r from-primary to-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Prêt pour un Nettoyage Professionnel ?
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Réservez dès maintenant et profitez d'un service de qualité supérieure
          </p>
          <Link to="/booking" className="btn-primary inline-block">
            Réserver Votre Créneau
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">✨</span>
                </div>
                <span className="font-bold text-lg">CarShine</span>
              </div>
              <p className="text-blue-100 text-sm">
                Le meilleur service de nettoyage automobile de votre région
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-blue-100 text-sm">
                <li><Link to="/services" className="hover:text-white transition-colors">Tous les Services</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Nettoyage Extérieur</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Nettoyage Intérieur</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-blue-100 text-sm">
                <li><Link to="/" className="hover:text-white transition-colors">Accueil</Link></li>
                <li><Link to="/booking" className="hover:text-white transition-colors">Réserver</Link></li>
                <li><Link to="/login" className="hover:text-white transition-colors">Admin</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-blue-100 text-sm">
                Tel: +33 1 23 45 67 89<br/>
                Email: info@carshine.fr
              </p>
            </div>
          </div>
          <div className="border-t border-blue-800 pt-8 text-center text-blue-100 text-sm">
            <p>&copy; 2024 CarShine. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Header } from '@/components/Header';
import { Check } from 'lucide-react';

export default function Services() {
  const { services } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'exterior' | 'interior' | 'complete'>('all');

  const filteredServices = selectedCategory === 'all'
    ? services
    : services.filter(s => s.category === selectedCategory);

  const categories = [
    { id: 'all', label: 'Tous les Services' },
    { id: 'exterior', label: 'Nettoyage Extérieur' },
    { id: 'interior', label: 'Nettoyage Intérieur' },
    { id: 'complete', label: 'Forfaits Complets' },
  ];

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-900 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nos Services</h1>
          <p className="text-lg text-blue-100">
            Découvrez notre gamme complète de services de nettoyage automobile
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="section-padding bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-accent text-white'
                    : 'bg-secondary text-secondary-foreground hover:bg-gray-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="service-card hover:shadow-2xl transition-all transform hover:-translate-y-2 flex flex-col"
              >
                <h3 className="text-2xl font-bold text-primary mb-2">
                  {service.name}
                </h3>
                
                <p className="text-muted-foreground mb-6 flex-grow">
                  {service.description}
                </p>

                <div className="space-y-4 mb-6 pt-4 border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Durée:</span>
                    <span className="font-semibold text-primary">{service.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Catégorie:</span>
                    <span className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                      {service.category === 'exterior' && 'Extérieur'}
                      {service.category === 'interior' && 'Intérieur'}
                      {service.category === 'complete' && 'Complet'}
                    </span>
                  </div>
                </div>

                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl font-bold text-primary">
                    {service.price}€
                  </span>
                  <span className="text-muted-foreground">TTC</span>
                </div>

                <Link
                  to={`/booking?service=${service.id}`}
                  className="btn-primary text-center"
                >
                  Réserver ce Service
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">
            Services Additionnels
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="service-card">
              <div className="text-5xl mb-4">🔧</div>
              <h3 className="text-2xl font-bold text-primary mb-2">Mécanicien</h3>
              <p className="text-muted-foreground mb-6">
                Expertise en réparation et maintenance automobile
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Check size={18} className="text-accent" />
                  <span>Réparations générales</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={18} className="text-accent" />
                  <span>Maintenance</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={18} className="text-accent" />
                  <span>Diagnostic moteur</span>
                </li>
              </ul>
            </div>

            <div className="service-card">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold text-primary mb-2">Électricien</h3>
              <p className="text-muted-foreground mb-6">
                Spécialiste des systèmes électriques automobiles
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Check size={18} className="text-accent" />
                  <span>Batterie et alternateur</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={18} className="text-accent" />
                  <span>Système électrique</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={18} className="text-accent" />
                  <span>Réparation éclairage</span>
                </li>
              </ul>
            </div>

            <div className="service-card">
              <div className="text-5xl mb-4">🖥️</div>
              <h3 className="text-2xl font-bold text-primary mb-2">Électronicien</h3>
              <p className="text-muted-foreground mb-6">
                Expert en systèmes électroniques et numériques
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Check size={18} className="text-accent" />
                  <span>Infotainment</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={18} className="text-accent" />
                  <span>Systèmes numériques</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={18} className="text-accent" />
                  <span>Diagnostic électronique</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-accent text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Vous avez des Questions ?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Notre équipe est prête à vous aider pour choisir le service parfait
          </p>
          <Link to="/booking" className="bg-white text-accent hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors inline-block">
            Réserver une Consultation
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center text-blue-100 text-sm">
          <p>&copy; 2024 CarShine. Tous droits réservés.</p>
        </div>
      </footer>
    </>
  );
}

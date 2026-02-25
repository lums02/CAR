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

      {/* Technicians Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">
              Services Additionnels - Notre Équipe Spécialisée
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez nos prestataires experts pour tous vos besoins automobiles complémentaires
            </p>
          </div>

          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12 border border-border mb-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-5xl mb-4">🔧</div>
                <h3 className="text-xl font-bold text-primary mb-2">Mécanicien</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Expert en réparation et maintenance automobile
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center justify-center gap-2">
                    <Check size={16} className="text-accent" />
                    Réparations générales
                  </li>
                  <li className="flex items-center justify-center gap-2">
                    <Check size={16} className="text-accent" />
                    Maintenance
                  </li>
                  <li className="flex items-center justify-center gap-2">
                    <Check size={16} className="text-accent" />
                    Diagnostic moteur
                  </li>
                </ul>
              </div>

              <div>
                <div className="text-5xl mb-4">⚡</div>
                <h3 className="text-xl font-bold text-primary mb-2">Électricien</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Spécialiste des systèmes électriques
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center justify-center gap-2">
                    <Check size={16} className="text-accent" />
                    Batterie et alternateur
                  </li>
                  <li className="flex items-center justify-center gap-2">
                    <Check size={16} className="text-accent" />
                    Système électrique
                  </li>
                  <li className="flex items-center justify-center gap-2">
                    <Check size={16} className="text-accent" />
                    Réparation éclairage
                  </li>
                </ul>
              </div>

              <div>
                <div className="text-5xl mb-4">🖥️</div>
                <h3 className="text-xl font-bold text-primary mb-2">Électronicien</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Expert en systèmes numériques
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center justify-center gap-2">
                    <Check size={16} className="text-accent" />
                    Infotainment
                  </li>
                  <li className="flex items-center justify-center gap-2">
                    <Check size={16} className="text-accent" />
                    Systèmes numériques
                  </li>
                  <li className="flex items-center justify-center gap-2">
                    <Check size={16} className="text-accent" />
                    Diagnostic électronique
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/technicians"
              className="btn-primary inline-block"
            >
              Voir la Liste Complète des Prestataires
            </Link>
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

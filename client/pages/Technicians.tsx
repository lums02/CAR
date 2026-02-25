import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Header } from '@/components/Header';
import { Star, Check, X, MessageSquare } from 'lucide-react';

export default function Technicians() {
  const { technicians } = useApp();
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const techToShow = selectedTech
    ? technicians.find(t => t.id === selectedTech)
    : null;

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-900 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Notre Équipe de Prestataires
          </h1>
          <p className="text-lg text-blue-100">
            Des experts qualifiés à votre service pour tous vos besoins automobiles
          </p>
        </div>
      </section>

      {/* Technicians Grid */}
      <section className="section-padding bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {technicians.map((tech) => (
              <div
                key={tech.id}
                className="service-card hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-2 flex flex-col"
                onClick={() => setSelectedTech(tech.id)}
              >
                {/* Avatar */}
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-accent to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">
                    {getInitials(tech.name)}
                  </span>
                </div>

                {/* Info */}
                <h3 className="text-2xl font-bold text-primary mb-2 text-center">
                  {tech.name}
                </h3>

                <p className="text-accent font-semibold text-center mb-2">
                  {tech.title}
                </p>

                {/* Rating */}
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(tech.rating) ? 'fill-accent text-accent' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">{tech.rating}/5</span>
                </div>

                {/* Experience */}
                <p className="text-center text-sm text-muted-foreground mb-4">
                  {tech.experience} d'expérience
                </p>

                {/* Specialties */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-primary mb-2 text-center">Spécialités:</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {tech.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-center justify-center gap-2 mb-6 flex-grow">
                  {tech.available ? (
                    <>
                      <Check size={18} className="text-green-500" />
                      <span className="text-green-600 font-semibold text-sm">Disponible</span>
                    </>
                  ) : (
                    <>
                      <X size={18} className="text-red-500" />
                      <span className="text-red-600 font-semibold text-sm">Indisponible</span>
                    </>
                  )}
                </div>

                {/* View More Button */}
                <button
                  onClick={() => setSelectedTech(tech.id)}
                  className="w-full bg-secondary text-secondary-foreground hover:bg-gray-100 px-4 py-2 rounded-lg font-semibold transition-colors"
                >
                  Voir Plus
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      {techToShow && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedTech(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-blue-900 text-white p-8 sticky top-0">
              <button
                onClick={() => setSelectedTech(null)}
                className="text-white hover:bg-white/20 rounded-lg p-2 float-right transition-colors"
              >
                ✕
              </button>
              <div className="clear-both">
                <div className="w-32 h-32 mx-auto mb-6 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">
                    {getInitials(techToShow.name)}
                  </span>
                </div>
                <h2 className="text-4xl font-bold text-center mb-2">
                  {techToShow.name}
                </h2>
                <p className="text-center text-xl text-blue-100 mb-4">
                  {techToShow.title}
                </p>
                <div className="flex items-center justify-center gap-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className={i < Math.floor(techToShow.rating) ? 'fill-white text-white' : 'text-blue-300'}
                      />
                    ))}
                  </div>
                  <span className="text-white font-semibold">{techToShow.rating}/5</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-8">
              {/* About */}
              <div>
                <h3 className="text-2xl font-bold text-primary mb-3">À Propos</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {techToShow.description}
                </p>
              </div>

              {/* Experience & Status */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-primary/10 rounded-lg p-6">
                  <p className="text-muted-foreground text-sm mb-1">Expérience</p>
                  <p className="text-3xl font-bold text-primary">
                    {techToShow.experience}
                  </p>
                </div>
                <div className={`rounded-lg p-6 ${techToShow.available ? 'bg-green-50' : 'bg-red-50'}`}>
                  <p className="text-muted-foreground text-sm mb-1">Disponibilité</p>
                  <div className="flex items-center gap-2">
                    {techToShow.available ? (
                      <>
                        <Check size={24} className="text-green-600" />
                        <span className="text-2xl font-bold text-green-600">Disponible</span>
                      </>
                    ) : (
                      <>
                        <X size={24} className="text-red-600" />
                        <span className="text-2xl font-bold text-red-600">Indisponible</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Specialties */}
              <div>
                <h3 className="text-2xl font-bold text-primary mb-4">Spécialités</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {techToShow.specialties.map((spec) => (
                    <div
                      key={spec}
                      className="bg-accent/10 border-2 border-accent/30 rounded-lg p-4 flex items-center gap-3"
                    >
                      <Check size={20} className="text-accent flex-shrink-0" />
                      <span className="font-semibold text-primary">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-secondary/30 rounded-lg p-6 border border-secondary">
                <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                  <MessageSquare size={20} />
                  Intéressé par ce prestataire ?
                </h3>
                <p className="text-muted-foreground mb-4">
                  Vous pouvez sélectionner ce prestataire lors de votre réservation de service.
                </p>
                <Link
                  to={`/booking?technician=${techToShow.id}`}
                  className="btn-primary inline-block"
                >
                  Réserver avec ce Prestataire
                </Link>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedTech(null)}
                className="w-full bg-secondary text-secondary-foreground hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Info Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">
            Comment Réserver un Prestataire ?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">1</span>
              </div>
              <h3 className="font-bold text-primary mb-2">
                Parcourez les Prestataires
              </h3>
              <p className="text-muted-foreground text-sm">
                Consultez les profils détaillés de nos experts avec leurs spécialités et notes.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">2</span>
              </div>
              <h3 className="font-bold text-primary mb-2">
                Sélectionnez un Service
              </h3>
              <p className="text-muted-foreground text-sm">
                Allez au formulaire de réservation et choisissez votre prestataire préféré.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">3</span>
              </div>
              <h3 className="font-bold text-primary mb-2">
                Confirmez votre Réservation
              </h3>
              <p className="text-muted-foreground text-sm">
                Complétez le formulaire et confirmez. Le prestataire vous contactera.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Réservez Dès Maintenant
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Bénéficiez de l'expertise de nos prestataires qualifiés
          </p>
          <Link to="/booking" className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors inline-block">
            Créer une Réservation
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

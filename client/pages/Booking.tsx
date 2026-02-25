import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Header } from '@/components/Header';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface FormErrors {
  clientName?: string;
  contact?: string;
  date?: string;
  serviceId?: string;
  timeSlot?: string;
}

export default function Booking() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { services, technicians, addOrder } = useApp();

  const [formData, setFormData] = useState({
    clientName: '',
    contact: '',
    date: '',
    serviceId: searchParams.get('service') || '',
    timeSlot: 'morning' as 'morning' | 'afternoon' | 'evening',
    technicianId: '',
    additionalInfo: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);

  // Set minimum date to today
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    // Set a default value for testing
    setFormData(prev => ({
      ...prev,
      date: prev.date || today,
    }));
  }, []);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.clientName.trim()) {
      newErrors.clientName = 'Le nom est requis';
    }

    if (!formData.contact.trim()) {
      newErrors.contact = 'Le contact (téléphone ou email) est requis';
    } else if (!/^[\w\s\-@.+()]+$/.test(formData.contact)) {
      newErrors.contact = 'Le contact est invalide';
    }

    if (!formData.date) {
      newErrors.date = 'La date est requise';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'La date doit être à partir d\'aujourd\'hui';
      }
    }

    if (!formData.serviceId) {
      newErrors.serviceId = 'Veuillez sélectionner un service';
    }

    if (!formData.timeSlot) {
      newErrors.timeSlot = 'Veuillez sélectionner un créneau horaire';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const orderId = addOrder({
      clientName: formData.clientName,
      contact: formData.contact,
      date: formData.date,
      timeSlot: formData.timeSlot,
      serviceId: formData.serviceId,
      technicianId: formData.technicianId || undefined,
      additionalInfo: formData.additionalInfo,
    });

    setSubmittedOrderId(orderId);
    setSubmitted(true);

    // Reset form
    setFormData({
      clientName: '',
      contact: '',
      date: new Date().toISOString().split('T')[0],
      serviceId: '',
      timeSlot: 'morning',
      technicianId: '',
      additionalInfo: '',
    });

    // Scroll to top
    window.scrollTo(0, 0);
  };

  if (submitted) {
    return (
      <>
        <Header />
        
        <section className="section-padding bg-green-50">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
              <div className="flex justify-center mb-6">
                <CheckCircle className="text-green-500" size={80} />
              </div>
              <h2 className="text-4xl font-bold text-green-600 mb-4">
                Commande Confirmée !
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Merci pour votre réservation. Votre numéro de commande est:
              </p>
              <div className="bg-primary/10 border-2 border-primary rounded-lg p-4 mb-8">
                <p className="text-3xl font-bold text-primary">{submittedOrderId}</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8 text-left">
                <h3 className="font-bold text-primary mb-4">Résumé de votre commande:</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p><strong>Nom:</strong> {formData.clientName}</p>
                  <p><strong>Contact:</strong> {formData.contact}</p>
                  <p><strong>Date:</strong> {new Date(formData.date).toLocaleDateString('fr-FR')}</p>
                  <p><strong>Créneau:</strong> {
                    formData.timeSlot === 'morning' && 'Matin (8h-12h)' ||
                    formData.timeSlot === 'afternoon' && 'Après-midi (12h-17h)' ||
                    formData.timeSlot === 'evening' && 'Soir (17h-20h)'
                  }</p>
                  <p><strong>Service:</strong> {services.find(s => s.id === formData.serviceId)?.name}</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-8">
                Vous recevrez une confirmation par email ou SMS. Notre équipe vous contactera pour confirmer les détails de votre réservation.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  navigate('/');
                }}
                className="btn-primary"
              >
                Retour à l'Accueil
              </button>
            </div>
          </div>
        </section>

        <footer className="bg-primary text-white py-8 px-4 md:px-8">
          <div className="max-w-7xl mx-auto text-center text-blue-100 text-sm">
            <p>&copy; 2024 CarShine. Tous droits réservés.</p>
          </div>
        </footer>
      </>
    );
  }

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-900 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Réserver un Service</h1>
          <p className="text-lg text-blue-100">
            Complétez le formulaire ci-dessous pour réserver votre nettoyage automobile
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section-padding bg-secondary/30">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  Nom Complet *
                </label>
                <input
                  type="text"
                  name="clientName"
                  value={formData.clientName}
                  onChange={handleChange}
                  placeholder="Votre nom"
                  className={`w-full px-4 py-3 border rounded-lg font-medium transition-colors ${
                    errors.clientName
                      ? 'border-red-500 bg-red-50'
                      : 'border-border hover:border-accent'
                  } focus:outline-none focus:ring-2 focus:ring-accent`}
                />
                {errors.clientName && (
                  <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                    <AlertCircle size={16} />
                    {errors.clientName}
                  </div>
                )}
              </div>

              {/* Contact Field */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  Téléphone ou Email *
                </label>
                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="06 12 34 56 78 ou email@exemple.com"
                  className={`w-full px-4 py-3 border rounded-lg font-medium transition-colors ${
                    errors.contact
                      ? 'border-red-500 bg-red-50'
                      : 'border-border hover:border-accent'
                  } focus:outline-none focus:ring-2 focus:ring-accent`}
                />
                {errors.contact && (
                  <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                    <AlertCircle size={16} />
                    {errors.contact}
                  </div>
                )}
              </div>

              {/* Date Field */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  Date de la Réservation *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className={`w-full px-4 py-3 border rounded-lg font-medium transition-colors ${
                    errors.date
                      ? 'border-red-500 bg-red-50'
                      : 'border-border hover:border-accent'
                  } focus:outline-none focus:ring-2 focus:ring-accent`}
                />
                {errors.date && (
                  <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                    <AlertCircle size={16} />
                    {errors.date}
                  </div>
                )}
              </div>

              {/* Time Slot Field */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  Créneau Horaire *
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: 'morning', label: 'Matin', time: '8h - 12h' },
                    { value: 'afternoon', label: 'Après-midi', time: '12h - 17h' },
                    { value: 'evening', label: 'Soir', time: '17h - 20h' },
                  ].map(slot => (
                    <label key={slot.value} className="cursor-pointer">
                      <input
                        type="radio"
                        name="timeSlot"
                        value={slot.value}
                        checked={formData.timeSlot === slot.value}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <div
                        className={`p-4 rounded-lg border-2 transition-all text-center ${
                          formData.timeSlot === slot.value
                            ? 'border-accent bg-accent/10'
                            : 'border-border bg-secondary hover:border-accent'
                        }`}
                      >
                        <div className="font-bold text-primary">{slot.label}</div>
                        <div className="text-xs text-muted-foreground">{slot.time}</div>
                      </div>
                    </label>
                  ))}
                </div>
                {errors.timeSlot && (
                  <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                    <AlertCircle size={16} />
                    {errors.timeSlot}
                  </div>
                )}
              </div>

              {/* Service Field */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  Service *
                </label>
                <select
                  name="serviceId"
                  value={formData.serviceId}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg font-medium transition-colors ${
                    errors.serviceId
                      ? 'border-red-500 bg-red-50'
                      : 'border-border hover:border-accent'
                  } focus:outline-none focus:ring-2 focus:ring-accent`}
                >
                  <option value="">Sélectionnez un service</option>
                  {services.map(service => (
                    <option key={service.id} value={service.id}>
                      {service.name} - {service.price}€
                    </option>
                  ))}
                </select>
                {errors.serviceId && (
                  <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                    <AlertCircle size={16} />
                    {errors.serviceId}
                  </div>
                )}
              </div>

              {/* Technician Field */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  Prestataire Supplémentaire (Optionnel)
                </label>
                <select
                  name="technicianId"
                  value={formData.technicianId}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-border rounded-lg font-medium transition-colors hover:border-accent focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">Aucun prestataire</option>
                  {technicians.map(tech => (
                    <option key={tech.id} value={tech.id}>
                      {tech.name} - {tech.specialties.join(', ')}
                    </option>
                  ))}
                </select>
              </div>

              {/* Additional Info */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  Informations Supplémentaires
                </label>
                <textarea
                  name="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={handleChange}
                  placeholder="Avez-vous des demandes spéciales ou des informations à nous communiquer ?"
                  rows={4}
                  className="w-full px-4 py-3 border border-border rounded-lg font-medium transition-colors hover:border-accent focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full btn-primary text-lg"
              >
                Confirmer la Réservation
              </button>

              <p className="text-center text-sm text-muted-foreground">
                Les champs marqués d'un * sont obligatoires
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">
            Questions Fréquemment Posées
          </h2>

          <div className="space-y-6">
            <div className="border-b border-border pb-6">
              <h3 className="text-lg font-bold text-primary mb-2">
                Puis-je modifier ma réservation ?
              </h3>
              <p className="text-muted-foreground">
                Oui, vous pouvez modifier ou annuler votre réservation en nous contactant par téléphone ou email jusqu'à 24 heures avant votre rendez-vous.
              </p>
            </div>

            <div className="border-b border-border pb-6">
              <h3 className="text-lg font-bold text-primary mb-2">
                Acceptez-vous les annulations de dernière minute ?
              </h3>
              <p className="text-muted-foreground">
                Nous facturons une pénalité de 20% pour les annulations faites moins de 24 heures avant le rendez-vous.
              </p>
            </div>

            <div className="border-b border-border pb-6">
              <h3 className="text-lg font-bold text-primary mb-2">
                Y a-t-il un délai minimum entre deux rendez-vous ?
              </h3>
              <p className="text-muted-foreground">
                Pour la même voiture, nous recommandons un délai d'au moins 2 semaines entre les nettoyages complets. Cependant, vous pouvez programmer des nettoyages rapides plus fréquemment.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-primary mb-2">
                Livrez-vous à domicile ou en entreprise ?
              </h3>
              <p className="text-muted-foreground">
                Nous proposons uniquement les services dans notre atelier situé au cœur de la ville. Cependant, nous acceptons les véhicules tous les jours pour assurer votre satisfaction.
              </p>
            </div>
          </div>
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

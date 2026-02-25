import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Header } from '@/components/Header';
import { Trash2, Filter } from 'lucide-react';

export default function Admin() {
  const navigate = useNavigate();
  const { isAdmin, orders, services, deleteOrder } = useApp();
  const [filterStatus, setFilterStatus] = useState<'all' | 'upcoming' | 'past'>('all');

  // Redirect if not authenticated
  if (!isAdmin) {
    navigate('/login');
    return null;
  }

  const filteredOrders = useMemo(() => {
    const now = new Date();

    return orders.filter(order => {
      const orderDate = new Date(order.date);

      if (filterStatus === 'upcoming') {
        return orderDate >= now;
      } else if (filterStatus === 'past') {
        return orderDate < now;
      }

      return true;
    });
  }, [orders, filterStatus]);

  const getServiceName = (serviceId: string) => {
    return services.find(s => s.id === serviceId)?.name || 'Service inconnu';
  };

  const getServicePrice = (serviceId: string) => {
    return services.find(s => s.id === serviceId)?.price || 0;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', {
      weekday: 'short',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getTimeSlotLabel = (slot: string) => {
    switch (slot) {
      case 'morning':
        return 'Matin (8h-12h)';
      case 'afternoon':
        return 'Après-midi (12h-17h)';
      case 'evening':
        return 'Soir (17h-20h)';
      default:
        return slot;
    }
  };

  const totalRevenue = filteredOrders.reduce((sum, order) => {
    return sum + getServicePrice(order.serviceId);
  }, 0);

  return (
    <>
      <Header />

      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary to-blue-900 text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Tableau de Bord Admin
          </h1>
          <p className="text-blue-100">
            Gérez vos commandes et consultez les statistiques
          </p>
        </div>
      </section>

      {/* Dashboard Stats */}
      <section className="px-4 md:px-8 py-12 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
              <div className="text-sm text-muted-foreground font-medium mb-2">
                Total Commandes
              </div>
              <div className="text-4xl font-bold text-primary">
                {filteredOrders.length}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
              <div className="text-sm text-muted-foreground font-medium mb-2">
                Chiffre d'Affaires
              </div>
              <div className="text-4xl font-bold text-accent">
                {totalRevenue}€
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
              <div className="text-sm text-muted-foreground font-medium mb-2">
                Commandes à Venir
              </div>
              <div className="text-4xl font-bold text-blue-600">
                {orders.filter(o => new Date(o.date) >= new Date()).length}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
              <div className="text-sm text-muted-foreground font-medium mb-2">
                Commandes Passées
              </div>
              <div className="text-4xl font-bold text-gray-600">
                {orders.filter(o => new Date(o.date) < new Date()).length}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Orders Table */}
      <section className="px-4 md:px-8 py-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-primary">
              Gestion des Commandes
            </h2>

            {/* Filter Buttons */}
            <div className="flex gap-2 flex-wrap">
              {[
                { value: 'all' as const, label: 'Toutes' },
                { value: 'upcoming' as const, label: 'À Venir' },
                { value: 'past' as const, label: 'Passées' },
              ].map(btn => (
                <button
                  key={btn.value}
                  onClick={() => setFilterStatus(btn.value)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                    filterStatus === btn.value
                      ? 'bg-accent text-white'
                      : 'bg-secondary text-secondary-foreground hover:bg-gray-100'
                  }`}
                >
                  <Filter size={16} />
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="bg-secondary/50 rounded-xl p-12 text-center">
              <p className="text-lg text-muted-foreground">
                Aucune commande disponible pour ce filtre
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto border border-border rounded-xl">
              <table className="w-full">
                <thead className="bg-secondary/50 border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">
                      Client
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">
                      Contact
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">
                      Date
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">
                      Service
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">
                      Créneau
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">
                      Prix
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order, idx) => (
                    <tr
                      key={order.id}
                      className={`border-b border-border hover:bg-secondary/30 transition-colors ${
                        idx % 2 === 0 ? '' : 'bg-secondary/10'
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="font-semibold text-primary">
                          {order.clientName}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-muted-foreground">
                          {order.contact}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm">
                          {formatDate(order.date)}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm">
                          {getServiceName(order.serviceId)}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-muted-foreground">
                          {getTimeSlotLabel(order.timeSlot)}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-accent">
                          {getServicePrice(order.serviceId)}€
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => {
                            if (confirm('Êtes-vous sûr de vouloir supprimer cette commande ?')) {
                              deleteOrder(order.id);
                            }
                          }}
                          className="text-red-500 hover:text-red-700 transition-colors p-2 rounded hover:bg-red-50"
                          title="Supprimer"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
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

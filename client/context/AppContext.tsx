import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'exterior' | 'interior' | 'complete';
  duration: string;
}

export interface Technician {
  id: string;
  name: string;
  title: string;
  specialties: string[];
  available: boolean;
  experience: string;
  rating: number;
  description: string;
  image?: string;
}

export interface Order {
  id: string;
  clientName: string;
  contact: string;
  date: string;
  timeSlot: 'morning' | 'afternoon' | 'evening';
  serviceId: string;
  technicianId?: string;
  additionalInfo: string;
  timestamp: number;
}

interface AppContextType {
  services: Service[];
  technicians: Technician[];
  orders: Order[];
  isAdmin: boolean;
  adminUsername: string;
  addOrder: (order: Omit<Order, 'id' | 'timestamp'>) => string;
  deleteOrder: (orderId: string) => void;
  loginAdmin: (username: string, password: string) => boolean;
  logoutAdmin: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');

  const services: Service[] = [
    {
      id: '1',
      name: 'Nettoyage Extérieur Standard',
      description: 'Lavage complet du véhicule, lustrage et polissage',
      price: 35,
      category: 'exterior',
      duration: '45 min',
    },
    {
      id: '2',
      name: 'Nettoyage Extérieur Premium',
      description: 'Nettoyage en profondeur avec traitement céramique',
      price: 65,
      category: 'exterior',
      duration: '90 min',
    },
    {
      id: '3',
      name: 'Nettoyage Intérieur Standard',
      description: 'Nettoyage des sièges, tapis et intérieur',
      price: 45,
      category: 'interior',
      duration: '60 min',
    },
    {
      id: '4',
      name: 'Nettoyage Intérieur Premium',
      description: 'Nettoyage professionnel en profondeur avec protection textile',
      price: 75,
      category: 'interior',
      duration: '90 min',
    },
    {
      id: '5',
      name: 'Forfait Complet Économique',
      description: 'Extérieur standard + intérieur standard',
      price: 75,
      category: 'complete',
      duration: '2h',
    },
    {
      id: '6',
      name: 'Forfait Complet Premium',
      description: 'Extérieur premium + intérieur premium avec tous les traitements',
      price: 130,
      category: 'complete',
      duration: '3h',
    },
  ];

  const technicians: Technician[] = [
    {
      id: 'tech1',
      name: 'Marc Dupont',
      title: 'Mécanicien Pro',
      specialties: ['Réparations', 'Maintenance', 'Diagnostic'],
      available: true,
      experience: '15 ans',
      rating: 4.9,
      description: 'Expert en mécanique générale avec plus de 15 ans d\'expérience. Spécialisé dans les réparations moteur, transmission et systèmes de freinage. Certifié pour tous les types de véhicules.',
    },
    {
      id: 'tech2',
      name: 'Sophie Laurent',
      title: 'Électricien Auto',
      specialties: ['Batterie', 'Alternateur', 'Systèmes électriques'],
      available: true,
      experience: '12 ans',
      rating: 4.8,
      description: 'Spécialiste en systèmes électriques automobiles. Diagnostique et répare tous types de défaillances électriques. Maintenance batterie et alternateur incluse.',
    },
    {
      id: 'tech3',
      name: 'Jean Moreau',
      title: 'Électronicien Expert',
      specialties: ['Infotainment', 'GPS', 'Systèmes embarqués'],
      available: true,
      experience: '10 ans',
      rating: 4.7,
      description: 'Expert en systèmes électroniques et numériques du véhicule. Programmation, diagnostic et réparation des systèmes embarqués, GPS, et infotainment.',
    },
  ];

  // Load orders from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem('carwash_orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  // Save orders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('carwash_orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (order: Omit<Order, 'id' | 'timestamp'>): string => {
    const newOrder: Order = {
      ...order,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    setOrders([...orders, newOrder]);
    return newOrder.id;
  };

  const deleteOrder = (orderId: string) => {
    setOrders(orders.filter(order => order.id !== orderId));
  };

  const loginAdmin = (username: string, password: string): boolean => {
    // Hardcoded credentials for demo
    const adminAccounts = {
      'admin': 'password123',
      'demo': 'demo123',
    };

    if (adminAccounts[username as keyof typeof adminAccounts] === password) {
      setIsAdmin(true);
      setAdminUsername(username);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    setAdminUsername('');
  };

  return (
    <AppContext.Provider
      value={{
        services,
        technicians,
        orders,
        isAdmin,
        adminUsername,
        addOrder,
        deleteOrder,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

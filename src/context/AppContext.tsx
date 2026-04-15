import React from 'react';
import { Product, products as baseProducts } from '../data/mockData';

type User = {
  name: string;
  email: string;
  password: string;
};

type AppContextValue = {
  isAuthenticated: boolean;
  currentUser: User | null;
  products: Product[];
  favorites: string[];
  myListingIds: string[];
  signUp: (name: string, email: string, password: string) => { ok: boolean; message?: string };
  signIn: (email: string, password: string) => { ok: boolean; message?: string };
  signOut: () => void;
  toggleFavorite: (id: string) => void;
  addListing: (payload: {
    title: string;
    category: Product['category'];
    price: number;
    description: string;
    image?: string;
  }) => void;
  deleteListing: (id: string) => void;
};

const AppContext = React.createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = React.useState<User[]>([]);
  const [currentUser, setCurrentUser] = React.useState<User | null>(null);
  const [products, setProducts] = React.useState<Product[]>(baseProducts);
  const [favorites, setFavorites] = React.useState<string[]>([
    'table-1',
    'chair-1',
    'stand-1',
    'desk-1',
    'lamp-1',
  ]);
  const [myListingIds, setMyListingIds] = React.useState<string[]>([
    'table-1',
    'chair-1',
    'stand-1',
  ]);

  const signUp = (name: string, email: string, password: string) => {
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { ok: false, message: 'Account with this email already exists.' };
    }

    const user = { name, email, password };
    setUsers(prev => [...prev, user]);
    setCurrentUser(user);
    return { ok: true };
  };

  const signIn = (email: string, password: string) => {
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    );
    if (!user) {
      return { ok: false, message: 'Invalid email or password.' };
    }
    setCurrentUser(user);
    return { ok: true };
  };

  const signOut = () => {
    setCurrentUser(null);
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => (prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]));
  };

  const addListing = (payload: {
    title: string;
    category: Product['category'];
    price: number;
    description: string;
    image?: string;
  }) => {
    const id = `listing-${Date.now()}`;
    const newListing: Product = {
      id,
      title: payload.title,
      category: payload.category,
      price: payload.price,
      description: payload.description,
      image:
        payload.image ??
        'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=600',
    };
    setProducts(prev => [newListing, ...prev]);
    setMyListingIds(prev => [id, ...prev]);
  };

  const deleteListing = (id: string) => {
    setMyListingIds(prev => prev.filter(item => item !== id));
    setFavorites(prev => prev.filter(item => item !== id));
    setProducts(prev => prev.filter(item => item.id !== id));
  };

  const value: AppContextValue = {
    isAuthenticated: !!currentUser,
    currentUser,
    products,
    favorites,
    myListingIds,
    signUp,
    signIn,
    signOut,
    toggleFavorite,
    addListing,
    deleteListing,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = React.useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}

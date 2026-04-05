import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type OrderStatus = "new" | "cooking" | "ready" | "done" | "declined";

export interface OrderItem {
  qty: number;
  name: string;
  price: number;
  note?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerInitials: string;
  distanceKm: number;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: Date;
  urgentMinutes?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  icon: string;
  price: number;
  rating: number;
  ordersThisWeek: number;
  isAvailable: boolean;
  isGhost?: boolean;
  ghostUnlock?: number;
  loyalCustomers?: number;
  badge?: string;
}

export interface HistoryOrder {
  id: string;
  orderNumber: string;
  dishName: string;
  dishIcon: string;
  customerName: string;
  time: string;
  amount: number;
  rating: number;
}

interface AppContextType {
  isOnline: boolean;
  setIsOnline: (v: boolean) => void;
  orders: Order[];
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  menuItems: MenuItem[];
  toggleMenuItem: (id: string) => void;
  historyOrders: HistoryOrder[];
  selectedPeriod: string;
  setSelectedPeriod: (p: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

const INITIAL_ORDERS: Order[] = [
  {
    id: "1",
    orderNumber: "CR-2847",
    customerName: "Riya Sharma",
    customerInitials: "RS",
    distanceKm: 1.2,
    items: [
      { qty: 2, name: "Chicken Biryani", price: 640 },
      { qty: 1, name: "Mango Lassi", price: 90, note: "extra sweet" },
      { qty: 1, name: "Seekh Kebab", price: 280 },
    ],
    total: 1010,
    status: "new",
    createdAt: new Date(),
    urgentMinutes: 4,
  },
  {
    id: "2",
    orderNumber: "CR-2849",
    customerName: "Meera Pillai",
    customerInitials: "MP",
    distanceKm: 0.8,
    items: [
      { qty: 1, name: "Dal Makhani", price: 180, note: "less spicy" },
      { qty: 3, name: "Butter Naan", price: 90 },
    ],
    total: 270,
    status: "new",
    createdAt: new Date(),
  },
  {
    id: "3",
    orderNumber: "CR-2850",
    customerName: "Suresh Thampi",
    customerInitials: "ST",
    distanceKm: 2.1,
    items: [{ qty: 1, name: "Prawn Biryani", price: 420 }],
    total: 420,
    status: "new",
    createdAt: new Date(),
  },
  {
    id: "4",
    orderNumber: "CR-2845",
    customerName: "Arjun Kumar",
    customerInitials: "AK",
    distanceKm: 1.5,
    items: [
      { qty: 1, name: "Chicken Biryani", price: 320 },
      { qty: 2, name: "Mango Lassi", price: 180 },
    ],
    total: 500,
    status: "cooking",
    createdAt: new Date(),
  },
  {
    id: "5",
    orderNumber: "CR-2843",
    customerName: "Lakshmi Venkat",
    customerInitials: "LV",
    distanceKm: 0.6,
    items: [
      { qty: 1, name: "Chicken Biryani", price: 320 },
      { qty: 1, name: "Butter Naan", price: 30 },
    ],
    total: 350,
    status: "ready",
    createdAt: new Date(),
  },
];

const INITIAL_MENU: MenuItem[] = [
  {
    id: "1",
    name: "Chicken Biryani",
    icon: "🍛",
    price: 320,
    rating: 4.9,
    ordersThisWeek: 142,
    isAvailable: true,
    badge: "Top seller",
  },
  {
    id: "2",
    name: "Dal Makhani",
    icon: "🥘",
    price: 180,
    rating: 4.7,
    ordersThisWeek: 89,
    isAvailable: true,
  },
  {
    id: "3",
    name: "Seekh Kebab",
    icon: "🍢",
    price: 280,
    rating: 4.8,
    ordersThisWeek: 61,
    isAvailable: true,
  },
  {
    id: "4",
    name: "Mango Lassi",
    icon: "🥛",
    price: 90,
    rating: 4.6,
    ordersThisWeek: 55,
    isAvailable: true,
  },
  {
    id: "5",
    name: "Butter Naan",
    icon: "🫓",
    price: 30,
    rating: 4.5,
    ordersThisWeek: 48,
    isAvailable: true,
  },
  {
    id: "6",
    name: "Secret Nihari",
    icon: "🫕",
    price: 480,
    rating: 0,
    ordersThisWeek: 0,
    isAvailable: true,
    isGhost: true,
    ghostUnlock: 5,
    loyalCustomers: 12,
  },
  {
    id: "7",
    name: "Prawn Biryani",
    icon: "🦐",
    price: 420,
    rating: 4.9,
    ordersThisWeek: 0,
    isAvailable: false,
    badge: "Low stock",
  },
  {
    id: "8",
    name: "Chicken Tikka",
    icon: "🍗",
    price: 280,
    rating: 4.7,
    ordersThisWeek: 34,
    isAvailable: true,
  },
];

const HISTORY_ORDERS: HistoryOrder[] = [
  {
    id: "h1",
    orderNumber: "CR-2844",
    dishName: "Chicken Biryani × 2",
    dishIcon: "🍛",
    customerName: "Arjun K.",
    time: "Today 1:20 PM",
    amount: 640,
    rating: 5.0,
  },
  {
    id: "h2",
    orderNumber: "CR-2843",
    dishName: "Dal Makhani + Naan",
    dishIcon: "🥘",
    customerName: "Meera V.",
    time: "Today 12:45 PM",
    amount: 270,
    rating: 4.0,
  },
  {
    id: "h3",
    orderNumber: "CR-2842",
    dishName: "Seekh Kebab × 3",
    dishIcon: "🍢",
    customerName: "Priya R.",
    time: "Today 11:30 AM",
    amount: 840,
    rating: 4.8,
  },
  {
    id: "h4",
    orderNumber: "CR-2841",
    dishName: "Prawn Biryani",
    dishIcon: "🦐",
    customerName: "Kavya M.",
    time: "Today 10:15 AM",
    amount: 420,
    rating: 5.0,
  },
  {
    id: "h5",
    orderNumber: "CR-2840",
    dishName: "Chicken Tikka × 2",
    dishIcon: "🍗",
    customerName: "Rohit S.",
    time: "Yesterday 8:40 PM",
    amount: 560,
    rating: 4.5,
  },
  {
    id: "h6",
    orderNumber: "CR-2839",
    dishName: "Raita + Papad",
    dishIcon: "🥗",
    customerName: "Sneha T.",
    time: "Yesterday 7:20 PM",
    amount: 110,
    rating: 5.0,
  },
  {
    id: "h7",
    orderNumber: "CR-2838",
    dishName: "Chicken Biryani × 4",
    dishIcon: "🍛",
    customerName: "Vinod K.",
    time: "Yesterday 6:00 PM",
    amount: 1280,
    rating: 4.9,
  },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isOnline, setIsOnlineState] = useState(true);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU);
  const [selectedPeriod, setSelectedPeriod] = useState("Week");

  useEffect(() => {
    AsyncStorage.getItem("isOnline").then((v) => {
      if (v !== null) setIsOnlineState(v === "true");
    });
  }, []);

  const setIsOnline = useCallback((v: boolean) => {
    setIsOnlineState(v);
    AsyncStorage.setItem("isOnline", String(v));
  }, []);

  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
  }, []);

  const toggleMenuItem = useCallback((id: string) => {
    setMenuItems((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isAvailable: !m.isAvailable } : m))
    );
  }, []);

  return (
    <AppContext.Provider
      value={{
        isOnline,
        setIsOnline,
        orders,
        updateOrderStatus,
        menuItems,
        toggleMenuItem,
        historyOrders: HISTORY_ORDERS,
        selectedPeriod,
        setSelectedPeriod,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

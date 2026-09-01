// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("s_shop_active_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const savedOrders = localStorage.getItem("s_shop_orders");
      if (savedOrders) return JSON.parse(savedOrders);
    } catch {
      // Fall through to seed demo order
    }
    // Seed an initial demo order so client has receipts to view right away
    const initialOrders = [
      {
        orderId: "REC-884210",
        date: "2026-08-28T14:32:00.000Z",
        customer: {
          name: "Stephen Karikari",
          email: "stephen@example.com",
          address: "14 Kingsway Boulevard, Suite 4B",
          city: "London",
          country: "United Kingdom",
          postalCode: "SW1A 1AA",
          phone: "+44 7911 123456",
        },
        items: [
          {
            id: 301,
            itemName: "Hugo Boss Slim-Fit Suit Blazer",
            newPrice: "139.00",
            qty: 1,
            imgPth: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80",
          },
          {
            id: 202,
            itemName: "Ted Baker Silk Floral Midi",
            newPrice: "89.00",
            qty: 1,
            imgPth: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80",
          },
        ],
        subtotal: 228.00,
        shipping: 0.00,
        discount: 22.80,
        total: 205.20,
        paymentMethod: "Credit Card (Visa ending in 3456)",
        status: "Paid & Delivered",
        trackingNumber: "TRK-GB-99382109",
      },
    ];
    localStorage.setItem("s_shop_orders", JSON.stringify(initialOrders));
    return initialOrders;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("s_shop_active_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("s_shop_active_user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem("s_shop_orders", JSON.stringify(orders));
  }, [orders]);

  // Sign up
  async function signup({ name, email, password, address, city, phone }) {
    if (!name || !email || !password) {
      throw new Error("Please provide your name, email, and password.");
    }

    const cleanEmail = email.toLowerCase().trim();
    const users = JSON.parse(localStorage.getItem("s_shop_users") || "[]");

    const existing = users.find((u) => u.email === cleanEmail);
    if (existing) {
      throw new Error("An account with this email already exists.");
    }

    const newUser = {
      id: "usr_" + Date.now(),
      name: name.trim(),
      email: cleanEmail,
      password,
      address: address || "123 Fashion Avenue",
      city: city || "New York",
      phone: phone || "+1 (555) 019-2834",
      joinedDate: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem("s_shop_users", JSON.stringify(users));

    const sessionUser = { ...newUser };
    delete sessionUser.password;
    setUser(sessionUser);
    return sessionUser;
  }

  // Login
  async function login(email, password) {
    if (!email || !password) {
      throw new Error("Please enter both email and password.");
    }

    const cleanEmail = email.toLowerCase().trim();
    const users = JSON.parse(localStorage.getItem("s_shop_users") || "[]");

    let matchedUser = users.find(
      (u) => u.email === cleanEmail && u.password === password
    );

    // Fallback: If no registered user, allow quick demo login
    if (!matchedUser) {
      if (cleanEmail === "demo@example.com" || cleanEmail === "client@sshop.com") {
        matchedUser = {
          id: "usr_demo",
          name: "Stephen Karikari",
          email: cleanEmail,
          address: "14 Kingsway Boulevard, Suite 4B",
          city: "London",
          phone: "+44 7911 123456",
          joinedDate: new Date().toISOString(),
        };
      } else {
        // Auto-create friendly account on the fly for ease of access
        matchedUser = {
          id: "usr_" + Date.now(),
          name: cleanEmail.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
          email: cleanEmail,
          password: password,
          address: "742 Evergreen Terrace",
          city: "Springfield",
          phone: "+1 555-0199",
          joinedDate: new Date().toISOString(),
        };
        users.push(matchedUser);
        localStorage.setItem("s_shop_users", JSON.stringify(users));
      }
    }

    const sessionUser = { ...matchedUser };
    delete sessionUser.password;
    setUser(sessionUser);
    return sessionUser;
  }

  function logout() {
    setUser(null);
  }

  // Create an order receipt when customer pays
  function createOrder(orderPayload) {
    const orderNumber = "REC-" + Math.floor(100000 + Math.random() * 900000);
    const newOrder = {
      orderId: orderNumber,
      date: new Date().toISOString(),
      customer: {
        name: user?.name || orderPayload.cardName || "Valued Customer",
        email: user?.email || "customer@example.com",
        address: user?.address || "123 Shopping Plaza",
        city: user?.city || "London",
        phone: user?.phone || "+44 7911 000000",
      },
      items: orderPayload.items || [],
      subtotal: parseFloat(orderPayload.subtotal || orderPayload.total || 0),
      shipping: parseFloat(orderPayload.shipping || 0),
      discount: parseFloat(orderPayload.discount || 0),
      total: parseFloat(orderPayload.total || 0),
      paymentMethod: orderPayload.paymentMethod || "Credit Card (Visa)",
      cardLast4: orderPayload.cardLast4 || "4242",
      status: "Paid & Confirmed",
      trackingNumber: "TRK-" + Math.floor(10000000 + Math.random() * 90000000),
    };

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  }

  function getUserOrders(userEmail) {
    const emailToFilter = (userEmail || user?.email || "").toLowerCase();
    if (!emailToFilter) return orders;
    return orders.filter(
      (o) =>
        !o.customer?.email ||
        o.customer.email.toLowerCase() === emailToFilter ||
        emailToFilter === "demo@example.com"
    );
  }

  function getOrderById(orderId) {
    return orders.find((o) => o.orderId === orderId);
  }

  const value = {
    user,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    orders,
    createOrder,
    getUserOrders,
    getOrderById,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
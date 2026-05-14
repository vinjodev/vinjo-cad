"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
}

interface AuthContextType {
  user: User | null;
  signIn: () => Promise<void>;
  signOut: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check for mock user in local storage
    const storedUser = localStorage.getItem("vinjo_mock_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const signIn = async () => {
    setIsLoading(true);
    // Simulate Google OAuth delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const mockUser = {
      id: "user_123",
      name: "Alex Designer",
      email: "alex@example.com",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    };

    setUser(mockUser);
    localStorage.setItem("vinjo_mock_user", JSON.stringify(mockUser));
    setIsLoading(false);
    router.push("/dashboard");
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem("vinjo_mock_user");
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signOut, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

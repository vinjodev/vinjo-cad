"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useSession, signIn as nextAuthSignIn, signOut as nextAuthSignOut, SessionProvider } from "next-auth/react";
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
  signOut: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function AuthWrapper({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      setUser({
        id: (session.user as any).id || session.user.email,
        name: session.user.name || "",
        email: session.user.email || "",
        image: session.user.image || undefined,
      });
    } else {
      setUser(null);
    }
  }, [session, status]);

  const signIn = async () => {
    await nextAuthSignIn("google", { callbackUrl: "/dashboard" });
  };

  const signOut = async () => {
    await nextAuthSignOut({ callbackUrl: "/" });
  };

  return (
    <AuthContext.Provider value={{
      user,
      signIn,
      signOut,
      isLoading: status === "loading"
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AuthWrapper>
        {children}
      </AuthWrapper>
    </SessionProvider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

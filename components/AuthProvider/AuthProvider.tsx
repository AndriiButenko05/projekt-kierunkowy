"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/lib/store/authStore";
import { getMe } from "@/lib/api/clientApi";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, clearIsAuthenticated, setLoading, setUser } = useAuthStore();

  useEffect(() => {
    const checkUser = async () => {
      const userInStorage = useAuthStore.getState().user;

      if (userInStorage) {
        try {
          const freshUser = await getMe();
          setUser(freshUser);
        } catch (error) {
          console.log(error);
          clearIsAuthenticated();
        }
      } else {
        setLoading(false);
      }
    };

    checkUser();
  }, [clearIsAuthenticated, setLoading, setUser]);

  return <>{children}</>;
}

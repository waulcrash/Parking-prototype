import { useCallback, useState } from 'react';

const STORAGE_KEY = 'parking_admin';

export function useAdminAuth() {
  const [isAdmin, setIsAdmin] = useState<boolean>(
    () => localStorage.getItem(STORAGE_KEY) === 'true'
  );

  const login = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, 'true');
    setIsAdmin(true);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setIsAdmin(false);
  }, []);

  return { isAdmin, login, logout };
}
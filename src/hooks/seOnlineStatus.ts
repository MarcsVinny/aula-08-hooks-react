import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export function useOnlineStatus(): boolean {
  const context = useContext(AuthContext);

  // Mesma validação do useAuth: garante que o hook seja usado dentro do AuthProvider
  if (!context) {
    throw new Error('useOnlineStatus deve ser usado dentro de um AuthProvider');
  }

  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Limpeza dos eventos ao desmontar o componente
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
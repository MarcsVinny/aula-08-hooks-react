# Laboratório Prático de React Hooks com TypeScript

Projeto desenvolvido na aula 08 do curso de **Análise e Desenvolvimento de Sistemas**, com foco na prática dos principais Hooks do React utilizando TypeScript.

## 🛠️ Tecnologias Utilizadas

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)

---

## 📌 Atividade: Custom Hook `useOnlineStatus`

### O que foi desenvolvido

Foi criado o hook personalizado `useOnlineStatus`, localizado em `src/hooks/seOnlineStatus.ts`, que monitora em tempo real se a conexão de internet do usuário está ativa ou não.

### Regras seguidas

- O hook encapsula o `useContext(AuthContext)`, dependendo do contexto de autenticação da aplicação.
- Caso seja utilizado fora do `<AuthProvider />`, o hook lança um erro claro:
  ```
  Error: useOnlineStatus deve ser usado dentro de um AuthProvider
  ```
- O hook segue o mesmo padrão do `useAuth` apresentado em sala de aula.

### Como funciona

```ts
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
```

O resultado é exibido no componente `ComponenteContexto`, que mostra **🟢 Online** ou **🔴 Offline** de acordo com o status da conexão.

---

## 🚀 Como rodar o projeto

```bash
# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npm run dev
```

Acesse no navegador: `http://localhost:5173`

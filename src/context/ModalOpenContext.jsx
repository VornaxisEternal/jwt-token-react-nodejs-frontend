import { createContext, useContext, useState, useCallback } from 'react';

const ModalOpenContext = createContext(null);

export function ModalOpenProvider({ children }) {
  const [count, setCount] = useState(0);

  const registerOpen = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  const registerClose = useCallback(() => {
    setCount((c) => Math.max(0, c - 1));
  }, []);

  const value = { isModalOpen: count > 0, registerOpen, registerClose };

  return (
    <ModalOpenContext.Provider value={value}>{children}</ModalOpenContext.Provider>
  );
}

export function useModalOpen() {
  const context = useContext(ModalOpenContext);
  return context || { isModalOpen: false, registerOpen: () => {}, registerClose: () => {} };
}

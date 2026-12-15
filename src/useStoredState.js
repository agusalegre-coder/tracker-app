import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Un "hook" propio: funciona como useState, pero además guarda el valor en el celular.
// "migrate" es opcional: convierte datos guardados por una versión anterior de la app.
// status puede ser 'loading', 'ready' o 'error'.
export function useStoredState(key, initialValue, migrate = (saved) => saved) {
  const [value, setValue] = useState(initialValue);
  const [status, setStatus] = useState('loading');

  // 1) Al abrir la app, lee lo que había guardado.
  useEffect(() => {
    AsyncStorage.getItem(key)
      .then((text) => {
        if (text !== null) setValue(migrate(JSON.parse(text)));
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, [key]);

  // 2) Cada vez que el valor cambia, lo guarda (nunca antes de haber leído,
  //    para no pisar tus datos con una lista vacía).
  useEffect(() => {
    if (status !== 'ready') return;
    AsyncStorage.setItem(key, JSON.stringify(value)).catch((error) =>
      console.warn('No se pudo guardar', key, error)
    );
  }, [key, value, status]);

  return [value, setValue, status];
}

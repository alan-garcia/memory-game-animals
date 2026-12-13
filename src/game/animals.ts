import type { Animal } from './types';

const imageUrl = (fileName: string): string => `${import.meta.env.BASE_URL}images/${fileName}`;

export const ANIMALS: readonly Animal[] = [
  { id: 1, name: 'León', image: imageUrl('leon.jpg') },
  { id: 2, name: 'Elefante', image: imageUrl('elefante.jpg') },
  { id: 3, name: 'Vaca', image: imageUrl('vaca.jpg') },
  { id: 4, name: 'Perro', image: imageUrl('perro.jpg') },
  { id: 5, name: 'Mono', image: imageUrl('mono.jpg') },
  { id: 6, name: 'Oveja', image: imageUrl('oveja.jpg') },
  { id: 7, name: 'Búho', image: imageUrl('buho.jpg') },
  { id: 8, name: 'Burro', image: imageUrl('burro.jpg') },
  { id: 9, name: 'Caballo', image: imageUrl('caballo.jpg') },
  { id: 10, name: 'Cerdo', image: imageUrl('cerdo.jpg') },
  { id: 11, name: 'Gallo', image: imageUrl('gallo.jpg') },
  { id: 12, name: 'Gato', image: imageUrl('gato.jpg') },
  { id: 13, name: 'Pato', image: imageUrl('pato.jpg') },
  { id: 14, name: 'Pavo', image: imageUrl('pavo.jpg') },
  { id: 15, name: 'Pollito', image: imageUrl('pollito.jpg') },
];

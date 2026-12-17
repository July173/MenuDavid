import { describe, it, expect } from 'vitest';
import { formatPrice, filterDishesByCategory, searchDishes, getDishVariants } from '../js/menuHelper';

describe('menuHelper', () => {
  const sampleDishes = [
    {
      id: 'patacon',
      category: 'entradas',
      name: 'Patacona con chicharrón y guacamole',
      description: 'Patacón crujiente de plátano verde.',
      price: 15000,
    },
    {
      id: 'picada',
      category: 'tardear',
      name: 'Picada Criolla',
      description: 'Cerdo, pollo, res y chorizo.',
      price: 35000,
      priceLarge: 65000,
    },
  ];

  it('formats COP currency cleanly', () => {
    expect(formatPrice(19000)).toBe('$19.000');
    expect(formatPrice(null)).toBe('');
  });

  it('filters dishes by category or returns all', () => {
    expect(filterDishesByCategory(sampleDishes, 'entradas')).toHaveLength(1);
    expect(filterDishesByCategory(sampleDishes, 'all')).toHaveLength(2);
  });

  it('searches dishes ignoring accents and case', () => {
    expect(searchDishes(sampleDishes, 'chicharron')).toHaveLength(1);
    expect(searchDishes(sampleDishes, 'PLATANO')).toHaveLength(1);
    expect(searchDishes(sampleDishes, '')).toHaveLength(2);
  });

  it('normalizes dish variants from legacy multi-price fields', () => {
    expect(getDishVariants(sampleDishes[0])).toEqual([
      { id: 'estandar', label: 'Estándar', price: 15000 },
    ]);
    expect(getDishVariants(sampleDishes[1])).toEqual([
      { id: 'personal', label: 'Personal', price: 35000 },
      { id: 'familiar', label: 'Familiar', price: 65000 },
    ]);
  });
});

import { describe, it, expect } from 'vitest';
import {
  getWhatsAppDishLink,
  getWhatsAppCartLink,
  formatCartWhatsAppMessage,
} from '../js/whatsapp';

describe('whatsapp order builder', () => {
  it('builds a dish link including variant label when present', () => {
    const url = getWhatsAppDishLink('Picada Criolla', 65000, 'Familiar');
    const decoded = decodeURIComponent(url);
    expect(url).toContain('https://wa.me/');
    expect(decoded).toContain('Picada Criolla (Familiar)');
    expect(decoded).toContain('$65.000');
  });

  it('formats a full multi-item cart order with customer note and total', () => {
    const items = [
      {
        name: 'Bandeja paisa de la casa',
        variantLabel: 'Estándar',
        quantity: 2,
        unitPrice: 33000,
      },
      {
        name: 'Limonadas Especiales',
        variantLabel: 'Coco',
        quantity: 1,
        unitPrice: 13000,
      },
    ];
    const message = formatCartWhatsAppMessage(items, {
      customerName: 'Brayan',
      orderType: 'Mesa en el restaurante',
      notes: 'Sin cebolla',
    });

    expect(message).toContain('2x Bandeja paisa de la casa (Estándar)');
    expect(message).toContain('1x Limonadas Especiales (Coco)');
    expect(message).toContain('$79.000');
    expect(message).toContain('Brayan');
    expect(message).toContain('Sin cebolla');

    const link = getWhatsAppCartLink(items, { customerName: 'Brayan' });
    expect(link).toContain('https://wa.me/');
  });
});

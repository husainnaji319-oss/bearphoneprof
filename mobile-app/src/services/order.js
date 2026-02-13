import { StorageService } from './storage';

export class OrderService {
  /**
   * Generate unique order ID
   * Format: BEAR-YYYYMMDD-HHMMSS
   */
  static generateOrderId() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    return `BEAR-${year}${month}${day}-${hours}${minutes}${seconds}`;
  }

  /**
   * Format date for invoice (Arabic)
   */
  static formatDate(date = new Date()) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    return `${day}/${month}/${year}`;
  }

  /**
   * Format time (Arabic)
   */
  static formatTime(date = new Date()) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${hours}:${minutes}`;
  }

  /**
   * Create new order
   */
  static async createOrder(cartItems, customerInfo = {}) {
    const total = this.calculateTotal(cartItems);
    
    const order = {
      orderId: this.generateOrderId(),
      date: this.formatDate(),
      time: this.formatTime(),
      items: cartItems,
      total: total,
      customerInfo: customerInfo,
      timestamp: Date.now(),
      status: 'pending',
    };

    // Save to local storage
    await StorageService.saveOrder(order);
    
    return order;
  }

  /**
   * Get all orders
   */
  static async getOrders() {
    return await StorageService.getOrders();
  }

  /**
   * Get order by ID
   */
  static async getOrderById(orderId) {
    const orders = await this.getOrders();
    return orders.find(order => order.orderId === orderId);
  }

  /**
   * Calculate total with VAT
   */
  static calculateTotal(items, vatRate = 0.15) {
    const subtotal = items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);
    
    // VAT is already included in Saudi prices
    return Math.round(subtotal * 100) / 100;
  }

  /**
   * Calculate subtotal without VAT
   */
  static calculateSubtotal(total, vatRate = 0.15) {
    return Math.round((total / (1 + vatRate)) * 100) / 100;
  }

  /**
   * Calculate VAT amount
   */
  static calculateVAT(total, vatRate = 0.15) {
    const subtotal = this.calculateSubtotal(total, vatRate);
    return Math.round((total - subtotal) * 100) / 100;
  }
}

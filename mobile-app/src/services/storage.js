import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  CART: '@bear_phone_cart',
  ORDERS: '@bear_phone_orders',
  SETTINGS: '@bear_phone_settings',
  ADMIN: '@bear_phone_admin',
  FAVORITES: '@bear_phone_favorites',
  PRODUCTS: '@bear_phone_products',
};

export class StorageService {
  // Cart
  static async saveCart(cart) {
    try {
      await AsyncStorage.setItem(KEYS.CART, JSON.stringify(cart));
      return true;
    } catch (error) {
      console.error('Save cart error:', error);
      return false;
    }
  }

  static async getCart() {
    try {
      const cart = await AsyncStorage.getItem(KEYS.CART);
      return cart ? JSON.parse(cart) : [];
    } catch (error) {
      console.error('Get cart error:', error);
      return [];
    }
  }

  static async clearCart() {
    try {
      await AsyncStorage.setItem(KEYS.CART, JSON.stringify([]));
      return true;
    } catch (error) {
      console.error('Clear cart error:', error);
      return false;
    }
  }

  // Orders
  static async saveOrder(order) {
    try {
      const orders = await this.getOrders();
      orders.unshift(order); // Add to beginning
      await AsyncStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
      return true;
    } catch (error) {
      console.error('Save order error:', error);
      return false;
    }
  }

  static async getOrders() {
    try {
      const orders = await AsyncStorage.getItem(KEYS.ORDERS);
      return orders ? JSON.parse(orders) : [];
    } catch (error) {
      console.error('Get orders error:', error);
      return [];
    }
  }

  // Settings
  static async saveSettings(settings) {
    try {
      await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
      return true;
    } catch (error) {
      console.error('Save settings error:', error);
      return false;
    }
  }

  static async getSettings() {
    try {
      const settings = await AsyncStorage.getItem(KEYS.SETTINGS);
      return settings ? JSON.parse(settings) : {
        whatsappNumber: '966548230051',
        email: 'iphonebear9@gmail.com',
        location: 'شارع الملك فهد، الخبر الشمالية',
        hidePrices: false,
        language: 'ar',
        notifications: true,
      };
    } catch (error) {
      console.error('Get settings error:', error);
      return {};
    }
  }

  // Admin
  static async saveAdminSettings(admin) {
    try {
      await AsyncStorage.setItem(KEYS.ADMIN, JSON.stringify(admin));
      return true;
    } catch (error) {
      console.error('Save admin error:', error);
      return false;
    }
  }

  static async getAdminSettings() {
    try {
      const admin = await AsyncStorage.getItem(KEYS.ADMIN);
      return admin ? JSON.parse(admin) : {
        pin: '1234',
        isUnlocked: false,
      };
    } catch (error) {
      console.error('Get admin error:', error);
      return { pin: '1234', isUnlocked: false };
    }
  }

  // Favorites
  static async saveFavorites(favorites) {
    try {
      await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(favorites));
      return true;
    } catch (error) {
      console.error('Save favorites error:', error);
      return false;
    }
  }

  static async getFavorites() {
    try {
      const favorites = await AsyncStorage.getItem(KEYS.FAVORITES);
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Get favorites error:', error);
      return [];
    }
  }

  // Products
  static async saveProducts(products) {
    try {
      await AsyncStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
      return true;
    } catch (error) {
      console.error('Save products error:', error);
      return false;
    }
  }

  static async getProducts() {
    try {
      const products = await AsyncStorage.getItem(KEYS.PRODUCTS);
      return products ? JSON.parse(products) : [];
    } catch (error) {
      console.error('Get products error:', error);
      return [];
    }
  }

  // Reset App
  static async resetAll() {
    try {
      await AsyncStorage.multiRemove([
        KEYS.CART,
        KEYS.ORDERS,
        KEYS.SETTINGS,
        KEYS.ADMIN,
        KEYS.FAVORITES,
      ]);
      return true;
    } catch (error) {
      console.error('Reset all error:', error);
      return false;
    }
  }
}

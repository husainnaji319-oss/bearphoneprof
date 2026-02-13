import * as Location from 'expo-location';

export class LocationService {
  /**
   * Request location permission
   */
  static async requestPermission() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Location permission error:', error);
      return false;
    }
  }

  /**
   * Get current location
   */
  static async getCurrentLocation() {
    try {
      const hasPermission = await this.requestPermission();
      
      if (!hasPermission) {
        return {
          success: false,
          error: 'permission_denied',
        };
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
        timeout: 10000,
        maximumAge: 1000,
      });

      return {
        success: true,
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy,
      };
    } catch (error) {
      console.error('Get location error:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Generate Google Maps URL
   */
  static generateMapsUrl(latitude, longitude) {
    return `https://maps.google.com/?q=${latitude},${longitude}`;
  }

  /**
   * Open location in maps app
   */
  static async openInMaps(latitude, longitude) {
    const url = this.generateMapsUrl(latitude, longitude);
    const { Linking } = require('react-native');
    
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Open maps error:', error);
      return false;
    }
  }
}

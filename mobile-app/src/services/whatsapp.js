import { Linking } from 'react-native';
import { BRAND_CONFIG } from '../config/brand';

export class WhatsAppService {
  /**
   * Generate Click-to-Chat link with encoded message
   */
  static generateLink(message) {
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodedMessage}`;
  }

  /**
   * Open WhatsApp with pre-filled message
   */
  static async openChat(message) {
    try {
      const url = this.generateLink(message);
      const supported = await Linking.canOpenURL(url);
      
      if (supported) {
        await Linking.openURL(url);
        return { success: true };
      } else {
        // Fallback to web WhatsApp
        const webUrl = `https://web.whatsapp.com/send?phone=${BRAND_CONFIG.whatsappNumber}&text=${encodeURIComponent(message)}`;
        await Linking.openURL(webUrl);
        return { success: true, fallback: true };
      }
    } catch (error) {
      console.error('WhatsApp Error:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Generate invoice message for order
   */
  static generateOrderMessage(order) {
    const { orderId, date, items, total } = order;
    
    let productsText = '';
    items.forEach(item => {
      productsText += `• ${item.name} – ${item.price} ${BRAND_CONFIG.currency}\n`;
    });

    return `مرحباً 👋
هذه تفاصيل طلبك من BEAR PHONE:

رقم الطلب: ${orderId}
التاريخ: ${date}

المنتجات:
${productsText}
الإجمالي: ${total} ${BRAND_CONFIG.currency}
شامل ضريبة القيمة المضافة

الموقع: ${BRAND_CONFIG.location}
البريد الإلكتروني: ${BRAND_CONFIG.email}

شكراً لاختياركم BEAR PHONE
${BRAND_CONFIG.tagline}`;
  }

  /**
   * Generate sell phone message
   */
  static generateSellPhoneMessage(data) {
    return `مرحباً 👋
لدي جهاز أرغب ببيعه:

الاسم: ${data.fullName}
رقم التواصل: ${data.contactNumber}
نوع الجهاز: ${data.deviceType}
نسبة البطارية: ${data.batteryHealth}%
السعة: ${data.storage}
تم فتحه من قبل: ${data.openedBefore ? 'نعم' : 'لا'}
تم تغيير قطع: ${data.partsReplaced ? 'نعم' : 'لا'}

بانتظار تقييمكم للجهاز.`;
  }

  /**
   * Generate Bear Hunt (VIP Service) message
   */
  static generateBearHuntMessage(data) {
    const locationUrl = data.latitude && data.longitude 
      ? `https://maps.google.com/?q=${data.latitude},${data.longitude}`
      : data.manualLocation || 'لم يتم تحديد الموقع';

    return `مرحباً 👋
طلب خدمة صيد الدب:

الاسم: ${data.name}
رقم التواصل: ${data.contactNumber}
نوع الجهاز: ${data.deviceType}
المشكلة: ${data.issueType}

الموقع:
${locationUrl}

يرجى التواصل معي بأسرع وقت.`;
  }

  /**
   * Generate general contact message
   */
  static generateContactMessage(name, message) {
    return `مرحباً 👋

الاسم: ${name}

الرسالة:
${message}`;
  }
}

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { WhatsAppService } from '../../services/whatsapp';
import { LocationService } from '../../services/location';
import { COLORS, SPACING, TYPOGRAPHY } from '../../config/theme';
import { AR_STRINGS } from '../../config/i18n';

export const BearHuntScreen = () => {
  const [formData, setFormData] = useState({
    name: '',
    contactNumber: '',
    deviceType: '',
    issueType: '',
    latitude: null,
    longitude: null,
    manualLocation: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationShared, setLocationShared] = useState(false);

  const handleGetLocation = async () => {
    setLocationLoading(true);
    
    try {
      const result = await LocationService.getCurrentLocation();
      
      if (result.success) {
        setFormData({
          ...formData,
          latitude: result.latitude,
          longitude: result.longitude,
        });
        setLocationShared(true);
        Alert.alert('تم بنجاح', AR_STRINGS.bearHunt.locationShared);
      } else {
        if (result.error === 'permission_denied') {
          Alert.alert(
            'تفعيل الموقع',
            'يرجى تفعيل خدمات الموقع من الإعدادات للمتابعة، أو أدخل الموقع يدوياً.',
            [
              { text: 'حسناً', style: 'cancel' },
            ]
          );
        } else {
          Alert.alert('خطأ', 'تعذر الحصول على الموقع. يرجى إدخاله يدوياً.');
        }
      }
    } finally {
      setLocationLoading(false);
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = AR_STRINGS.common.required;
    }

    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = AR_STRINGS.common.required;
    } else if (!/^[0-9]{10}$/.test(formData.contactNumber.replace(/\s/g, ''))) {
      newErrors.contactNumber = 'رقم غير صحيح (10 أرقام)';
    }

    if (!formData.deviceType.trim()) {
      newErrors.deviceType = AR_STRINGS.common.required;
    }

    if (!formData.issueType.trim()) {
      newErrors.issueType = AR_STRINGS.common.required;
    }

    if (!formData.latitude && !formData.manualLocation.trim()) {
      newErrors.location = 'يرجى مشاركة الموقع أو إدخاله يدوياً';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      Alert.alert('خطأ', 'يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    setLoading(true);

    try {
      const message = WhatsAppService.generateBearHuntMessage(formData);
      const result = await WhatsAppService.openChat(message);

      if (result.success) {
        Alert.alert(
          AR_STRINGS.bearHunt.successTitle,
          AR_STRINGS.bearHunt.successMessage,
          [
            {
              text: 'حسناً',
              onPress: () => {
                setFormData({
                  name: '',
                  contactNumber: '',
                  deviceType: '',
                  issueType: '',
                  latitude: null,
                  longitude: null,
                  manualLocation: '',
                });
                setLocationShared(false);
                setErrors({});
              },
            },
          ]
        );
      } else {
        Alert.alert('خطأ', 'تعذر فتح واتساب');
      }
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ أثناء المعالجة');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.emoji}>🐻</Text>
        <Text style={styles.title}>{AR_STRINGS.bearHunt.title}</Text>
        <Text style={styles.subtitle}>{AR_STRINGS.bearHunt.subtitle}</Text>
        <Text style={styles.description}>{AR_STRINGS.bearHunt.description}</Text>
      </View>

      <View style={styles.form}>
        <Input
          label={AR_STRINGS.bearHunt.name}
          value={formData.name}
          onChangeText={(text) => setFormData({ ...formData, name: text })}
          placeholder="أحمد محمد"
          error={errors.name}
          required
        />

        <Input
          label={AR_STRINGS.bearHunt.contactNumber}
          value={formData.contactNumber}
          onChangeText={(text) => setFormData({ ...formData, contactNumber: text })}
          keyboardType="phone-pad"
          placeholder="05XXXXXXXX"
          error={errors.contactNumber}
          required
        />

        <Input
          label={AR_STRINGS.bearHunt.deviceType}
          value={formData.deviceType}
          onChangeText={(text) => setFormData({ ...formData, deviceType: text })}
          placeholder="iPhone 15 Pro"
          error={errors.deviceType}
          required
        />

        <Input
          label={AR_STRINGS.bearHunt.issueType}
          value={formData.issueType}
          onChangeText={(text) => setFormData({ ...formData, issueType: text })}
          placeholder="شاشة مكسورة"
          multiline
          error={errors.issueType}
          required
        />

        <View style={styles.locationSection}>
          <Text style={styles.locationLabel}>
            {AR_STRINGS.bearHunt.shareLocation} *
          </Text>
          
          <Button
            title={locationShared ? '✓ ' + AR_STRINGS.bearHunt.locationShared : AR_STRINGS.bearHunt.shareLocation}
            onPress={handleGetLocation}
            loading={locationLoading}
            variant={locationShared ? 'secondary' : 'primary'}
            fullWidth
            style={styles.locationButton}
          />

          <View style={styles.orDivider}>
            <View style={styles.dividerLine} />
            <Text style={styles.orText}>أو</Text>
            <View style={styles.dividerLine} />
          </View>

          <Input
            label={AR_STRINGS.bearHunt.manualLocation}
            value={formData.manualLocation}
            onChangeText={(text) => setFormData({ ...formData, manualLocation: text })}
            placeholder="شارع الملك فهد، الخبر"
            multiline
          />

          {errors.location && (
            <Text style={styles.errorText}>{errors.location}</Text>
          )}
        </View>
      </View>

      <Button
        title={AR_STRINGS.bearHunt.submit}
        onPress={handleSubmit}
        loading={loading}
        fullWidth
        style={styles.submitButton}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  header: {
    marginBottom: SPACING.xxl,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  title: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: TYPOGRAPHY.h1,
    fontWeight: TYPOGRAPHY.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: TYPOGRAPHY.h4,
    color: COLORS.accent,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  description: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  form: {
    marginBottom: SPACING.xl,
  },
  locationSection: {
    marginTop: SPACING.md,
  },
  locationLabel: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    textAlign: 'right',
  },
  locationButton: {
    marginBottom: SPACING.lg,
  },
  orDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.divider,
  },
  orText: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textMuted,
    marginHorizontal: SPACING.lg,
  },
  errorText: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: TYPOGRAPHY.small,
    color: COLORS.error,
    marginTop: SPACING.xs,
    textAlign: 'right',
  },
  submitButton: {
    marginTop: SPACING.xl,
  },
});

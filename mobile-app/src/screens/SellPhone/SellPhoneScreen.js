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
import { COLORS, SPACING, TYPOGRAPHY, LAYOUT } from '../../config/theme';
import { AR_STRINGS } from '../../config/i18n';

export const SellPhoneScreen = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    contactNumber: '',
    deviceType: '',
    batteryHealth: '',
    storage: '',
    openedBefore: null,
    partsReplaced: null,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = AR_STRINGS.common.required;
    }

    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = AR_STRINGS.common.required;
    } else if (!/^[0-9]{10}$/.test(formData.contactNumber.replace(/\s/g, ''))) {
      newErrors.contactNumber = 'رقم غير صحيح (10 أرقام)';
    }

    if (!formData.deviceType.trim()) {
      newErrors.deviceType = AR_STRINGS.common.required;
    }

    if (!formData.batteryHealth.trim()) {
      newErrors.batteryHealth = AR_STRINGS.common.required;
    } else {
      const battery = parseInt(formData.batteryHealth);
      if (isNaN(battery) || battery < 0 || battery > 100) {
        newErrors.batteryHealth = 'يجب أن تكون بين 0-100';
      }
    }

    if (!formData.storage.trim()) {
      newErrors.storage = AR_STRINGS.common.required;
    }

    if (formData.openedBefore === null) {
      newErrors.openedBefore = AR_STRINGS.common.required;
    }

    if (formData.partsReplaced === null) {
      newErrors.partsReplaced = AR_STRINGS.common.required;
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
      const message = WhatsAppService.generateSellPhoneMessage(formData);
      const result = await WhatsAppService.openChat(message);

      if (result.success) {
        Alert.alert(
          AR_STRINGS.sellPhone.successTitle,
          AR_STRINGS.sellPhone.successMessage,
          [
            {
              text: 'حسناً',
              onPress: () => {
                // Reset form
                setFormData({
                  fullName: '',
                  contactNumber: '',
                  deviceType: '',
                  batteryHealth: '',
                  storage: '',
                  openedBefore: null,
                  partsReplaced: null,
                });
                setErrors({});
              },
            },
          ]
        );
      } else {
        Alert.alert('خطأ', 'تعذر فتح واتساب. تأكد من تثبيت التطبيق.');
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
        <Text style={styles.title}>{AR_STRINGS.sellPhone.title}</Text>
        <Text style={styles.subtitle}>{AR_STRINGS.sellPhone.subtitle}</Text>
        <Text style={styles.description}>{AR_STRINGS.sellPhone.description}</Text>
      </View>

      <View style={styles.form}>
        <Input
          label={AR_STRINGS.sellPhone.fullName}
          value={formData.fullName}
          onChangeText={(text) => setFormData({ ...formData, fullName: text })}
          placeholder="أحمد محمد"
          error={errors.fullName}
          required
        />

        <Input
          label={AR_STRINGS.sellPhone.contactNumber}
          value={formData.contactNumber}
          onChangeText={(text) => setFormData({ ...formData, contactNumber: text })}
          keyboardType="phone-pad"
          placeholder="05XXXXXXXX"
          error={errors.contactNumber}
          required
        />

        <Input
          label={AR_STRINGS.sellPhone.deviceType}
          value={formData.deviceType}
          onChangeText={(text) => setFormData({ ...formData, deviceType: text })}
          placeholder="iPhone 15 Pro Max"
          error={errors.deviceType}
          required
        />

        <Input
          label={AR_STRINGS.sellPhone.batteryHealth}
          value={formData.batteryHealth}
          onChangeText={(text) => setFormData({ ...formData, batteryHealth: text })}
          keyboardType="numeric"
          placeholder="95"
          error={errors.batteryHealth}
          maxLength={3}
          required
        />

        <Input
          label={AR_STRINGS.sellPhone.storage}
          value={formData.storage}
          onChangeText={(text) => setFormData({ ...formData, storage: text })}
          placeholder="256GB"
          error={errors.storage}
          required
        />

        <View style={styles.toggleGroup}>
          <Text style={styles.toggleLabel}>
            {AR_STRINGS.sellPhone.openedBefore} *
          </Text>
          <View style={styles.toggleButtons}>
            <Button
              title={AR_STRINGS.sellPhone.yes}
              onPress={() => setFormData({ ...formData, openedBefore: true })}
              variant={formData.openedBefore === true ? 'primary' : 'outline'}
              size="small"
              style={styles.toggleButton}
            />
            <Button
              title={AR_STRINGS.sellPhone.no}
              onPress={() => setFormData({ ...formData, openedBefore: false })}
              variant={formData.openedBefore === false ? 'primary' : 'outline'}
              size="small"
              style={styles.toggleButton}
            />
          </View>
          {errors.openedBefore && (
            <Text style={styles.errorText}>{errors.openedBefore}</Text>
          )}
        </View>

        <View style={styles.toggleGroup}>
          <Text style={styles.toggleLabel}>
            {AR_STRINGS.sellPhone.partsReplaced} *
          </Text>
          <View style={styles.toggleButtons}>
            <Button
              title={AR_STRINGS.sellPhone.yes}
              onPress={() => setFormData({ ...formData, partsReplaced: true })}
              variant={formData.partsReplaced === true ? 'primary' : 'outline'}
              size="small"
              style={styles.toggleButton}
            />
            <Button
              title={AR_STRINGS.sellPhone.no}
              onPress={() => setFormData({ ...formData, partsReplaced: false })}
              variant={formData.partsReplaced === false ? 'primary' : 'outline'}
              size="small"
              style={styles.toggleButton}
            />
          </View>
          {errors.partsReplaced && (
            <Text style={styles.errorText}>{errors.partsReplaced}</Text>
          )}
        </View>
      </View>

      <Button
        title={AR_STRINGS.sellPhone.submit}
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
    alignItems: 'flex-end',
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
  },
  description: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'right',
  },
  form: {
    marginBottom: SPACING.xl,
  },
  toggleGroup: {
    marginBottom: SPACING.lg,
  },
  toggleLabel: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    textAlign: 'right',
  },
  toggleButtons: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  toggleButton: {
    flex: 1,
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

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '../../components/common/Button';
import { COLORS, SPACING, TYPOGRAPHY } from '../../config/theme';
import { BRAND_CONFIG } from '../../config/brand';
import { AR_STRINGS } from '../../config/i18n';

export const HomeScreen = () => {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.logo}>BEAR PHONE</Text>
        <Text style={styles.logoArabic}>{BRAND_CONFIG.appNameArabic}</Text>
        <Text style={styles.tagline}>{BRAND_CONFIG.tagline}</Text>
        <Text style={styles.taglineArabic}>{BRAND_CONFIG.taglineArabic}</Text>
      </View>

      <View style={styles.features}>
        <TouchableOpacity 
          style={[styles.featureCard, styles.sellCard]}
          onPress={() => navigation.navigate('SellPhone')}
        >
          <Text style={styles.featureEmoji}>💰</Text>
          <Text style={styles.featureTitle}>{AR_STRINGS.sellPhone.title}</Text>
          <Text style={styles.featureSubtitle}>{AR_STRINGS.sellPhone.subtitle}</Text>
          <Button 
            title="ابدأ الآن"
            variant="primary"
            size="small"
            style={styles.featureButton}
          />
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.featureCard, styles.bearCard]}
          onPress={() => navigation.navigate('BearHunt')}
        >
          <Text style={styles.featureEmoji}>🐻</Text>
          <Text style={styles.featureTitle}>{AR_STRINGS.bearHunt.title}</Text>
          <Text style={styles.featureSubtitle}>{AR_STRINGS.bearHunt.subtitle}</Text>
          <Button 
            title="اطلب الخدمة"
            variant="primary"
            size="small"
            style={styles.featureButton}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.shopSection}>
        <Text style={styles.sectionTitle}>{AR_STRINGS.home.featured}</Text>
        <Button 
          title={AR_STRINGS.home.shopNow}
          onPress={() => navigation.navigate('Products')}
          variant="outline"
          fullWidth
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>{BRAND_CONFIG.location}</Text>
        <Text style={styles.footerText}>{BRAND_CONFIG.email}</Text>
        <Text style={styles.footerText}>{BRAND_CONFIG.whatsappNumber}</Text>
      </View>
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
  },
  hero: {
    alignItems: 'center',
    paddingVertical: SPACING.xxxl,
  },
  logo: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: 36,
    fontWeight: TYPOGRAPHY.extraBold,
    color: COLORS.textPrimary,
    letterSpacing: 2,
  },
  logoArabic: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: 28,
    fontWeight: TYPOGRAPHY.bold,
    color: COLORS.accent,
    marginTop: SPACING.sm,
  },
  tagline: {
    fontFamily: TYPOGRAPHY.secondary,
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: SPACING.lg,
    letterSpacing: 1,
  },
  taglineArabic: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  features: {
    marginVertical: SPACING.xxl,
    gap: SPACING.lg,
  },
  featureCard: {
    backgroundColor: COLORS.surface2,
    padding: SPACING.xl,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.divider,
  },
  sellCard: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.accent,
  },
  bearCard: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
  },
  featureEmoji: {
    fontSize: 48,
    marginBottom: SPACING.md,
  },
  featureTitle: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: TYPOGRAPHY.h3,
    fontWeight: TYPOGRAPHY.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  featureSubtitle: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  featureButton: {
    minWidth: 120,
  },
  shopSection: {
    marginVertical: SPACING.xxl,
  },
  sectionTitle: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: TYPOGRAPHY.h3,
    fontWeight: TYPOGRAPHY.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.lg,
    textAlign: 'right',
  },
  footer: {
    marginTop: SPACING.xxxl,
    paddingTop: SPACING.xl,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  footerText: {
    fontFamily: TYPOGRAPHY.primary,
    fontSize: TYPOGRAPHY.small,
    color: COLORS.textMuted,
  },
});

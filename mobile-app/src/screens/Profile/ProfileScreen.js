import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Button } from '../../components/common/Button';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../config/theme';
import { AR_STRINGS } from '../../config/i18n';

export const ProfileScreen = () => {
  const navigation = useNavigation();
  
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>الخدمات المميزة</Text>
        <Button 
          title={AR_STRINGS.sellPhone.title}
          onPress={() => navigation.navigate('SellPhone')}
          variant="outline"
          fullWidth
          style={styles.button}
        />
        <Button 
          title={AR_STRINGS.bearHunt.title}
          onPress={() => navigation.navigate('BearHunt')}
          variant="outline"
          fullWidth
          style={styles.button}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  content: { padding: SPACING.lg },
  section: { marginBottom: SPACING.xxl },
  sectionTitle: { 
    fontFamily: TYPOGRAPHY.primary, 
    fontSize: TYPOGRAPHY.h3, 
    fontWeight: TYPOGRAPHY.bold,
    color: COLORS.textPrimary, 
    marginBottom: SPACING.lg,
    textAlign: 'right'
  },
  button: { marginBottom: SPACING.md },
});

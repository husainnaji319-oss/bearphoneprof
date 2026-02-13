import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../config/theme';

export const CartScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>CartScreen - Coming Soon</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
  text: { fontFamily: TYPOGRAPHY.primary, fontSize: TYPOGRAPHY.h3, color: COLORS.textPrimary },
});

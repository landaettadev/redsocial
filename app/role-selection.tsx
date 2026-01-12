import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Star } from 'lucide-react-native';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '@/constants/theme';
import { Button } from '@/components/Button';

export default function RoleSelectionScreen() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<'user' | 'pro' | null>(null);

  const handleContinue = () => {
    if (selectedRole === 'pro') {
      router.push('/pro-onboarding');
    } else {
      router.push('/(tabs)/home');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Choose your path</Text>
          <Text style={styles.subtitle}>
            Select how you want to use ProGram
          </Text>
        </View>

        <View style={styles.cards}>
          <TouchableOpacity
            style={[
              styles.card,
              selectedRole === 'user' && styles.selectedCard,
            ]}
            onPress={() => setSelectedRole('user')}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <User
                size={48}
                color={selectedRole === 'user' ? Colors.accent : Colors.primaryText}
              />
            </View>
            <Text style={styles.cardTitle}>Regular User</Text>
            <Text style={styles.cardDescription}>
              Discover, follow, and request services from professionals
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.card,
              styles.recommendedCard,
              selectedRole === 'pro' && styles.selectedCard,
            ]}
            onPress={() => setSelectedRole('pro')}
            activeOpacity={0.7}
          >
            <View style={styles.recommendedBadge}>
              <Text style={styles.recommendedText}>Recommended</Text>
            </View>
            <View style={styles.iconContainer}>
              <Star
                size={48}
                color={selectedRole === 'pro' ? Colors.accent : Colors.primaryText}
              />
            </View>
            <Text style={styles.cardTitle}>Pro Creator</Text>
            <Text style={styles.cardDescription}>
              Showcase your work, offer services, and grow your business
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          label="Continue"
          onPress={handleContinue}
          disabled={!selectedRole}
          fullWidth
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
  header: {
    paddingTop: Spacing.xl,
    marginBottom: Spacing.xl,
    alignItems: 'center',
  },
  title: {
    ...Typography.h1,
    color: Colors.primaryText,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.secondaryText,
    textAlign: 'center',
  },
  cards: {
    gap: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    ...Shadows.md,
  },
  recommendedCard: {
    borderColor: Colors.accent,
    borderWidth: 1,
  },
  selectedCard: {
    borderColor: Colors.accent,
    borderWidth: 2,
    backgroundColor: Colors.surface,
  },
  recommendedBadge: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  recommendedText: {
    ...Typography.small,
    color: Colors.surface,
    fontWeight: '600',
  },
  iconContainer: {
    marginBottom: Spacing.md,
  },
  cardTitle: {
    ...Typography.h2,
    color: Colors.primaryText,
    marginBottom: Spacing.xs,
  },
  cardDescription: {
    ...Typography.body,
    color: Colors.secondaryText,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
});

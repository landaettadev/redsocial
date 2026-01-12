import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Camera } from 'lucide-react-native';
import { Colors, Spacing, Typography, BorderRadius } from '@/constants/theme';
import { Button } from '@/components/Button';
import { InputField } from '@/components/InputField';
import { FilterChip } from '@/components/FilterChip';
import { CATEGORIES, CITIES } from '@/constants/mockData';

export default function ProOnboardingScreen() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [avatarUri, setAvatarUri] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [applyVerification, setApplyVerification] = useState(false);

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push('/(tabs)/home');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      router.back();
    }
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return displayName && username;
      case 2:
        return selectedCity;
      case 3:
        return selectedCategories.length > 0;
      default:
        return false;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={handleBack}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <ChevronLeft size={24} color={Colors.primaryText} />
        </TouchableOpacity>
        <Text style={styles.stepText}>Step {currentStep} of 3</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.progressBar}>
        {[1, 2, 3].map((step) => (
          <View
            key={step}
            style={[
              styles.progressSegment,
              step <= currentStep && styles.progressSegmentActive,
            ]}
          />
        ))}
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {currentStep === 1 && (
          <View style={styles.step}>
            <Text style={styles.title}>Set up your profile</Text>
            <Text style={styles.subtitle}>
              Let others know who you are
            </Text>

            <TouchableOpacity
              style={styles.avatarButton}
              activeOpacity={0.7}
              onPress={() => setAvatarUri('https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200')}
            >
              {avatarUri ? (
                <Image source={{ uri: avatarUri }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Camera size={32} color={Colors.secondaryText} />
                </View>
              )}
            </TouchableOpacity>
            <Text style={styles.avatarLabel}>Tap to upload photo</Text>

            <InputField
              label="Display Name"
              placeholder="Your full name"
              value={displayName}
              onChangeText={setDisplayName}
            />

            <InputField
              label="Username"
              placeholder="@username"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>
        )}

        {currentStep === 2 && (
          <View style={styles.step}>
            <Text style={styles.title}>Where are you based?</Text>
            <Text style={styles.subtitle}>
              Help clients find you in their area
            </Text>

            <View style={styles.chipsContainer}>
              {CITIES.map((city) => (
                <FilterChip
                  key={city}
                  label={city}
                  selected={selectedCity === city}
                  onPress={() => setSelectedCity(city)}
                />
              ))}
            </View>
          </View>
        )}

        {currentStep === 3 && (
          <View style={styles.step}>
            <Text style={styles.title}>What do you offer?</Text>
            <Text style={styles.subtitle}>
              Select your service categories
            </Text>

            <View style={styles.chipsContainer}>
              {CATEGORIES.map((category) => (
                <FilterChip
                  key={category}
                  label={category}
                  selected={selectedCategories.includes(category)}
                  onPress={() => toggleCategory(category)}
                />
              ))}
            </View>

            <TouchableOpacity
              style={styles.verificationToggle}
              onPress={() => setApplyVerification(!applyVerification)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.checkbox,
                  applyVerification && styles.checkboxActive,
                ]}
              />
              <View style={styles.verificationText}>
                <Text style={styles.verificationTitle}>
                  Apply for Verification
                </Text>
                <Text style={styles.verificationDescription}>
                  Get a verified badge to increase trust
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label={currentStep === 3 ? 'Complete' : 'Continue'}
          onPress={handleNext}
          disabled={!isStepValid()}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  backButton: {
    padding: Spacing.xs,
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
  },
  stepText: {
    ...Typography.bodyBold,
    color: Colors.secondaryText,
  },
  placeholder: {
    width: 44,
  },
  progressBar: {
    flexDirection: 'row',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  progressSegment: {
    flex: 1,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: BorderRadius.full,
  },
  progressSegmentActive: {
    backgroundColor: Colors.accent,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
  },
  step: {
    paddingTop: Spacing.lg,
  },
  title: {
    ...Typography.h1,
    color: Colors.primaryText,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.secondaryText,
    marginBottom: Spacing.xl,
  },
  avatarButton: {
    alignSelf: 'center',
    marginBottom: Spacing.xs,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: BorderRadius.full,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarLabel: {
    ...Typography.caption,
    color: Colors.secondaryText,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  verificationToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xl,
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.border,
    marginRight: Spacing.md,
  },
  checkboxActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  verificationText: {
    flex: 1,
  },
  verificationTitle: {
    ...Typography.bodyBold,
    color: Colors.primaryText,
  },
  verificationDescription: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
  },
});

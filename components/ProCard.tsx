import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MapPin, BadgeCheck } from 'lucide-react-native';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';
import type { Profile } from '@/constants/mockData';

interface ProCardProps {
  profile: Profile;
  onViewProfile?: () => void;
  onRequestService?: () => void;
}

export function ProCard({ profile, onViewProfile, onRequestService }: ProCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={{ uri: profile.avatarUrl }} style={styles.avatar} />
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{profile.displayName}</Text>
            {profile.isVerified && (
              <BadgeCheck size={18} color={Colors.accent} fill={Colors.accent} />
            )}
            {profile.verificationPending && (
              <View style={styles.pendingBadge}>
                <Text style={styles.pendingText}>Pending</Text>
              </View>
            )}
          </View>
          {profile.city && (
            <View style={styles.location}>
              <MapPin size={14} color={Colors.secondaryText} />
              <Text style={styles.city}>{profile.city}</Text>
            </View>
          )}
          {profile.bio && (
            <Text style={styles.bio} numberOfLines={2}>
              {profile.bio}
            </Text>
          )}
        </View>
      </View>

      {profile.categories.length > 0 && (
        <View style={styles.categories}>
          {profile.categories.slice(0, 3).map((category, index) => (
            <View key={index} style={styles.chip}>
              <Text style={styles.chipText}>{category}</Text>
            </View>
          ))}
        </View>
      )}

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.outlinedButton}
          onPress={onViewProfile}
          activeOpacity={0.7}
        >
          <Text style={styles.outlinedButtonText}>View Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.filledButton,
            profile.availabilityStatus === 'busy' && styles.busyButton,
          ]}
          onPress={onRequestService}
          activeOpacity={0.7}
          disabled={profile.availabilityStatus === 'busy'}
        >
          <Text style={styles.filledButtonText}>
            {profile.availabilityStatus === 'busy' ? 'Busy' : 'Request Service'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  header: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.full,
  },
  info: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.xs,
  },
  name: {
    ...Typography.h3,
    color: Colors.primaryText,
  },
  pendingBadge: {
    backgroundColor: Colors.warning,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  pendingText: {
    ...Typography.small,
    color: Colors.surface,
    fontWeight: '600',
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.xs,
  },
  city: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  bio: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  chip: {
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipText: {
    ...Typography.small,
    color: Colors.primaryText,
  },
  footer: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  outlinedButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
  },
  outlinedButtonText: {
    ...Typography.bodyBold,
    color: Colors.accent,
  },
  filledButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
  },
  busyButton: {
    backgroundColor: Colors.secondaryText,
  },
  filledButtonText: {
    ...Typography.bodyBold,
    color: Colors.surface,
  },
});

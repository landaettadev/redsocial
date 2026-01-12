import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
  Modal,
} from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, BadgeCheck, MapPin, MoreVertical } from 'lucide-react-native';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '@/constants/theme';
import { Button } from '@/components/Button';
import { MOCK_PROFILES, MOCK_POSTS } from '@/constants/mockData';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const router = useRouter();
  const [isOwnProfile] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const currentProfile = MOCK_PROFILES[0];
  const [isAvailable, setIsAvailable] = useState(
    currentProfile.availabilityStatus === 'open'
  );

  const userPosts = MOCK_POSTS.filter((p) => p.userId === currentProfile.id);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => setShowMenu(true)}
          activeOpacity={0.7}
        >
          {isOwnProfile ? (
            <Settings size={24} color={Colors.primaryText} />
          ) : (
            <MoreVertical size={24} color={Colors.primaryText} />
          )}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <Image source={{ uri: currentProfile.avatarUrl }} style={styles.avatar} />

          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{currentProfile.postsCount}</Text>
              <Text style={styles.statLabel}>Posts</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>
                {currentProfile.followersCount.toLocaleString()}
              </Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>
                {currentProfile.followingCount.toLocaleString()}
              </Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </View>
        </View>

        <View style={styles.profileInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.displayName}>{currentProfile.displayName}</Text>
            {currentProfile.isVerified && (
              <BadgeCheck size={20} color={Colors.accent} fill={Colors.accent} />
            )}
          </View>
          <Text style={styles.username}>@{currentProfile.username}</Text>
          {currentProfile.city && (
            <View style={styles.location}>
              <MapPin size={16} color={Colors.secondaryText} />
              <Text style={styles.city}>{currentProfile.city}</Text>
            </View>
          )}
          <Text style={styles.bio}>{currentProfile.bio}</Text>
        </View>

        {isOwnProfile ? (
          <View style={styles.actionsContainer}>
            <Button label="Edit Profile" variant="outlined" fullWidth />
          </View>
        ) : (
          <View style={styles.actionsContainer}>
            <Button label="Follow" fullWidth />
            <Button label="Request Service" variant="outlined" fullWidth />
          </View>
        )}

        {currentProfile.role === 'pro' && isOwnProfile && (
          <View style={styles.proDashboard}>
            <View style={styles.proDashboardHeader}>
              <View style={styles.proDashboardTitle}>
                <Text style={styles.proDashboardTitleText}>Pro Dashboard</Text>
                {currentProfile.isVerified ? (
                  <View style={styles.verifiedBadge}>
                    <BadgeCheck size={16} color={Colors.accent} fill={Colors.accent} />
                    <Text style={styles.verifiedText}>Verified</Text>
                  </View>
                ) : currentProfile.verificationPending ? (
                  <View style={styles.pendingBadge}>
                    <Text style={styles.pendingText}>Pending</Text>
                  </View>
                ) : null}
              </View>
            </View>

            <View style={styles.availabilityRow}>
              <Text style={styles.availabilityLabel}>Availability Status</Text>
              <View style={styles.availabilityToggle}>
                <Text style={styles.availabilityText}>
                  {isAvailable ? 'Open' : 'Busy'}
                </Text>
                <Switch
                  value={isAvailable}
                  onValueChange={setIsAvailable}
                  trackColor={{ false: Colors.border, true: Colors.accent }}
                  thumbColor={Colors.surface}
                />
              </View>
            </View>

            <Button
              label="Manage Requests"
              variant="outlined"
              onPress={() => router.push('/(tabs)/inbox')}
              fullWidth
            />
          </View>
        )}

        {currentProfile.categories.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <View style={styles.categories}>
              {currentProfile.categories.map((category, index) => (
                <View key={index} style={styles.chip}>
                  <Text style={styles.chipText}>{category}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Posts</Text>
          <View style={styles.grid}>
            {userPosts.map((post) => (
              <TouchableOpacity key={post.id} style={styles.gridItem} activeOpacity={0.9}>
                <Image source={{ uri: post.mediaUrl }} style={styles.gridImage} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={showMenu}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowMenu(false)}
      >
        <View style={styles.bottomSheet}>
          <View style={styles.bottomSheetContent}>
            <View style={styles.bottomSheetHandle} />
            <Text style={styles.bottomSheetTitle}>Profile Options</Text>

            <TouchableOpacity style={styles.menuOption} activeOpacity={0.7}>
              <Text style={styles.menuOptionText}>Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuOption} activeOpacity={0.7}>
              <Text style={styles.menuOptionText}>Privacy</Text>
            </TouchableOpacity>
            {currentProfile.isModerator && (
              <TouchableOpacity
                style={styles.menuOption}
                onPress={() => {
                  setShowMenu(false);
                  router.push('/moderation');
                }}
                activeOpacity={0.7}
              >
                <Text style={[styles.menuOptionText, styles.moderatorText]}>
                  Moderator Tools
                </Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={styles.menuOption}
              onPress={() => setShowMenu(false)}
              activeOpacity={0.7}
            >
              <Text style={[styles.menuOptionText, styles.logoutText]}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    ...Typography.h2,
    color: Colors.primaryText,
  },
  iconButton: {
    padding: Spacing.xs,
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    gap: Spacing.lg,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: BorderRadius.full,
  },
  stats: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    ...Typography.h3,
    color: Colors.primaryText,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  profileInfo: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  displayName: {
    ...Typography.h3,
    color: Colors.primaryText,
  },
  username: {
    ...Typography.body,
    color: Colors.secondaryText,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: Spacing.xs,
  },
  city: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  bio: {
    ...Typography.body,
    color: Colors.primaryText,
    marginTop: Spacing.sm,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  proDashboard: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderColor: Colors.accent,
    ...Shadows.md,
  },
  proDashboardHeader: {
    marginBottom: Spacing.md,
  },
  proDashboardTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  proDashboardTitleText: {
    ...Typography.h3,
    color: Colors.primaryText,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  verifiedText: {
    ...Typography.small,
    color: Colors.surface,
    fontWeight: '600',
  },
  pendingBadge: {
    backgroundColor: Colors.warning,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  pendingText: {
    ...Typography.small,
    color: Colors.surface,
    fontWeight: '600',
  },
  availabilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  availabilityLabel: {
    ...Typography.body,
    color: Colors.primaryText,
  },
  availabilityToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  availabilityText: {
    ...Typography.bodyBold,
    color: Colors.primaryText,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.primaryText,
    marginBottom: Spacing.md,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  chip: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipText: {
    ...Typography.body,
    color: Colors.primaryText,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
  },
  gridItem: {
    width: '32.5%',
    aspectRatio: 1,
  },
  gridImage: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.border,
    borderRadius: BorderRadius.sm,
  },
  bottomSheet: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: Colors.overlay,
  },
  bottomSheetContent: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: Spacing.lg,
  },
  bottomSheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: Spacing.md,
  },
  bottomSheetTitle: {
    ...Typography.h3,
    color: Colors.primaryText,
    marginBottom: Spacing.md,
  },
  menuOption: {
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuOptionText: {
    ...Typography.body,
    color: Colors.primaryText,
  },
  moderatorText: {
    color: Colors.accent,
    fontWeight: '600',
  },
  logoutText: {
    color: Colors.error,
  },
});

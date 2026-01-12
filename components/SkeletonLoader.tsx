import { View, StyleSheet, Animated } from 'react-native';
import { useEffect, useRef } from 'react';
import { Colors, Spacing, BorderRadius } from '@/constants/theme';

export function SkeletonPost() {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <View style={styles.postContainer}>
      <View style={styles.header}>
        <Animated.View style={[styles.avatar, { opacity }]} />
        <View style={styles.headerText}>
          <Animated.View style={[styles.textLine, styles.shortLine, { opacity }]} />
          <Animated.View style={[styles.textLine, styles.veryShortLine, { opacity }]} />
        </View>
      </View>
      <Animated.View style={[styles.media, { opacity }]} />
      <View style={styles.footer}>
        <Animated.View style={[styles.textLine, styles.shortLine, { opacity }]} />
        <Animated.View style={[styles.textLine, styles.longLine, { opacity }]} />
      </View>
    </View>
  );
}

export function SkeletonProCard() {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <View style={styles.proCardContainer}>
      <View style={styles.header}>
        <Animated.View style={[styles.largeAvatar, { opacity }]} />
        <View style={styles.headerText}>
          <Animated.View style={[styles.textLine, styles.mediumLine, { opacity }]} />
          <Animated.View style={[styles.textLine, styles.shortLine, { opacity }]} />
          <Animated.View style={[styles.textLine, styles.longLine, { opacity }]} />
        </View>
      </View>
      <View style={styles.chips}>
        <Animated.View style={[styles.chip, { opacity }]} />
        <Animated.View style={[styles.chip, { opacity }]} />
      </View>
      <View style={styles.buttons}>
        <Animated.View style={[styles.button, { opacity }]} />
        <Animated.View style={[styles.button, { opacity }]} />
      </View>
    </View>
  );
}

export function SkeletonList({ count = 3, type = 'post' }: { count?: number; type?: 'post' | 'pro' }) {
  const Component = type === 'post' ? SkeletonPost : SkeletonProCard;
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Component key={i} />
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  postContainer: {
    backgroundColor: Colors.surface,
    marginBottom: Spacing.sm,
  },
  proCardContainer: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    padding: Spacing.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.skeletonBase,
  },
  largeAvatar: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.skeletonBase,
  },
  headerText: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  textLine: {
    height: 12,
    backgroundColor: Colors.skeletonBase,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.xs,
  },
  shortLine: {
    width: '40%',
  },
  mediumLine: {
    width: '60%',
  },
  longLine: {
    width: '80%',
  },
  veryShortLine: {
    width: '25%',
  },
  media: {
    width: '100%',
    aspectRatio: 4 / 5,
    backgroundColor: Colors.skeletonBase,
  },
  footer: {
    padding: Spacing.md,
  },
  chips: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  chip: {
    width: 80,
    height: 28,
    backgroundColor: Colors.skeletonBase,
    borderRadius: BorderRadius.full,
  },
  buttons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  button: {
    flex: 1,
    height: 44,
    backgroundColor: Colors.skeletonBase,
    borderRadius: BorderRadius.md,
  },
});

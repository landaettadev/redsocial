import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react-native';
import { Colors, Spacing, Typography, BorderRadius } from '@/constants/theme';
import { ProCard } from '@/components/ProCard';
import { FilterChip } from '@/components/FilterChip';
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { SkeletonList } from '@/components/SkeletonLoader';
import { MOCK_PROFILES, CATEGORIES, CITIES } from '@/constants/mockData';
import { useRouter } from 'expo-router';

const SORT_OPTIONS = ['Relevance', 'Newest', 'Near Me', 'Top Rated'];

export default function DirectoryScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState('Relevance');

  const proProfiles = MOCK_PROFILES.filter((p) => p.role === 'pro');

  const filteredProfiles = proProfiles.filter((profile) => {
    if (selectedCity && profile.city !== selectedCity) return false;
    if (selectedCategories.length > 0) {
      const hasCategory = selectedCategories.some((cat) =>
        profile.categories.includes(cat)
      );
      if (!hasCategory) return false;
    }
    if (verifiedOnly && !profile.isVerified) return false;
    if (availableOnly && profile.availabilityStatus !== 'open') return false;
    return true;
  });

  const handleApplyFilters = () => {
    setShowFilters(false);
  };

  const handleClearFilters = () => {
    setSelectedCity(null);
    setSelectedCategories([]);
    setVerifiedOnly(false);
    setAvailableOnly(false);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const activeFiltersCount =
    (selectedCity ? 1 : 0) +
    selectedCategories.length +
    (verifiedOnly ? 1 : 0) +
    (availableOnly ? 1 : 0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Pro Directory</Text>
      </View>

      <View style={styles.toolbar}>
        <TouchableOpacity
          style={styles.toolbarButton}
          onPress={() => setShowFilters(true)}
          activeOpacity={0.7}
        >
          <SlidersHorizontal size={20} color={Colors.primaryText} />
          <Text style={styles.toolbarButtonText}>Filters</Text>
          {activeFiltersCount > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{activeFiltersCount}</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.toolbarButton}
          onPress={() => setShowSort(true)}
          activeOpacity={0.7}
        >
          <ArrowUpDown size={20} color={Colors.primaryText} />
          <Text style={styles.toolbarButtonText}>{sortBy}</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <FlatList
          data={[1, 2, 3]}
          keyExtractor={(item) => item.toString()}
          renderItem={() => <SkeletonList count={1} type="pro" />}
          contentContainerStyle={styles.list}
        />
      ) : filteredProfiles.length === 0 ? (
        <EmptyState
          title="No professionals found"
          description="Try adjusting your filters"
          actionLabel="Clear Filters"
          onAction={handleClearFilters}
        />
      ) : (
        <FlatList
          data={filteredProfiles}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProCard
              profile={item}
              onViewProfile={() => router.push('/(tabs)/profile')}
              onRequestService={() => router.push('/(tabs)/inbox')}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      <Modal
        visible={showFilters}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowFilters(false)}
      >
        <View style={styles.bottomSheet}>
          <View style={styles.bottomSheetContent}>
            <View style={styles.bottomSheetHandle} />
            <View style={styles.bottomSheetHeader}>
              <Text style={styles.bottomSheetTitle}>Filters</Text>
              <TouchableOpacity onPress={handleClearFilters} activeOpacity={0.7}>
                <Text style={styles.clearText}>Clear All</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.filterSectionTitle}>City</Text>
              <View style={styles.chipsContainer}>
                {CITIES.map((city) => (
                  <FilterChip
                    key={city}
                    label={city}
                    selected={selectedCity === city}
                    onPress={() => setSelectedCity(city === selectedCity ? null : city)}
                  />
                ))}
              </View>

              <Text style={styles.filterSectionTitle}>Categories</Text>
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

              <Text style={styles.filterSectionTitle}>Options</Text>
              <TouchableOpacity
                style={styles.option}
                onPress={() => setVerifiedOnly(!verifiedOnly)}
                activeOpacity={0.7}
              >
                <View
                  style={[styles.checkbox, verifiedOnly && styles.checkboxActive]}
                />
                <Text style={styles.optionText}>Verified Only</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.option}
                onPress={() => setAvailableOnly(!availableOnly)}
                activeOpacity={0.7}
              >
                <View
                  style={[styles.checkbox, availableOnly && styles.checkboxActive]}
                />
                <Text style={styles.optionText}>Available Only</Text>
              </TouchableOpacity>
            </ScrollView>

            <View style={styles.bottomSheetFooter}>
              <Button label="Apply" onPress={handleApplyFilters} fullWidth />
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={showSort}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowSort(false)}
      >
        <View style={styles.bottomSheet}>
          <View style={styles.bottomSheetContent}>
            <View style={styles.bottomSheetHandle} />
            <Text style={styles.bottomSheetTitle}>Sort By</Text>

            {SORT_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.sortOption}
                onPress={() => {
                  setSortBy(option);
                  setShowSort(false);
                }}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.sortOptionText,
                    sortBy === option && styles.sortOptionTextActive,
                  ]}
                >
                  {option}
                </Text>
                {sortBy === option && (
                  <View style={styles.selectedIndicator} />
                )}
              </TouchableOpacity>
            ))}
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
  toolbar: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  toolbarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 44,
  },
  toolbarButtonText: {
    ...Typography.body,
    color: Colors.primaryText,
  },
  filterBadge: {
    backgroundColor: Colors.accent,
    borderRadius: BorderRadius.full,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  filterBadgeText: {
    ...Typography.small,
    fontSize: 10,
    color: Colors.surface,
    fontWeight: '700',
  },
  list: {
    padding: Spacing.md,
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
    maxHeight: '80%',
  },
  bottomSheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: Spacing.md,
  },
  bottomSheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  bottomSheetTitle: {
    ...Typography.h3,
    color: Colors.primaryText,
  },
  clearText: {
    ...Typography.bodyBold,
    color: Colors.accent,
  },
  filterSectionTitle: {
    ...Typography.bodyBold,
    color: Colors.primaryText,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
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
  optionText: {
    ...Typography.body,
    color: Colors.primaryText,
  },
  bottomSheetFooter: {
    marginTop: Spacing.lg,
  },
  sortOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sortOptionText: {
    ...Typography.body,
    color: Colors.primaryText,
  },
  sortOptionTextActive: {
    ...Typography.bodyBold,
    color: Colors.accent,
  },
  selectedIndicator: {
    width: 8,
    height: 8,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.accent,
  },
});

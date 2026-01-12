import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, AlertTriangle } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '@/constants/theme';
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { MOCK_REPORTS } from '@/constants/mockData';

export default function ModerationScreen() {
  const router = useRouter();
  const [reports, setReports] = useState(MOCK_REPORTS);
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [showActionDialog, setShowActionDialog] = useState(false);

  const pendingReports = reports.filter((r) => r.status === 'pending');

  const handleDismiss = (reportId: string) => {
    setReports((prev) =>
      prev.map((report) =>
        report.id === reportId ? { ...report, status: 'dismissed' } : report
      )
    );
    setSelectedReport(null);
  };

  const handleTakeAction = (reportId: string) => {
    setShowActionDialog(true);
  };

  const confirmAction = () => {
    if (selectedReport) {
      setReports((prev) =>
        prev.map((report) =>
          report.id === selectedReport.id ? { ...report, status: 'reviewed' } : report
        )
      );
      setShowActionDialog(false);
      setSelectedReport(null);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <ChevronLeft size={24} color={Colors.primaryText} />
        </TouchableOpacity>
        <Text style={styles.title}>Moderation Queue</Text>
        <View style={styles.placeholder} />
      </View>

      {pendingReports.length === 0 ? (
        <EmptyState
          title="No pending reports"
          description="All reports have been reviewed"
        />
      ) : (
        <FlatList
          data={pendingReports}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.reportCard}
              onPress={() => setSelectedReport(item)}
              activeOpacity={0.7}
            >
              <View style={styles.reportHeader}>
                <View style={styles.iconContainer}>
                  <AlertTriangle size={24} color={Colors.warning} />
                </View>
                <View style={styles.reportInfo}>
                  <Text style={styles.reportId}>Report #{item.id.slice(0, 8)}</Text>
                  <Text style={styles.reportTime}>{item.createdAt}</Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    item.status === 'pending' && styles.pendingBadge,
                    item.status === 'reviewed' && styles.reviewedBadge,
                    item.status === 'dismissed' && styles.dismissedBadge,
                  ]}
                >
                  <Text style={styles.statusText}>
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                  </Text>
                </View>
              </View>

              <View style={styles.reportContent}>
                <Text style={styles.reasonLabel}>Reason:</Text>
                <Text style={styles.reasonText}>{item.reason}</Text>
                {item.postId && (
                  <Text style={styles.postIdText}>Post ID: {item.postId}</Text>
                )}
              </View>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      <Modal
        visible={!!selectedReport}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedReport(null)}
      >
        {selectedReport && (
          <View style={styles.bottomSheet}>
            <View style={styles.bottomSheetContent}>
              <View style={styles.bottomSheetHandle} />
              <Text style={styles.bottomSheetTitle}>Report Details</Text>

              <View style={styles.detailsContainer}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Report ID:</Text>
                  <Text style={styles.detailValue}>
                    #{selectedReport.id.slice(0, 8)}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Status:</Text>
                  <Text style={styles.detailValue}>{selectedReport.status}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Reason:</Text>
                  <Text style={styles.detailValue}>{selectedReport.reason}</Text>
                </View>
                {selectedReport.postId && (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Post ID:</Text>
                    <Text style={styles.detailValue}>{selectedReport.postId}</Text>
                  </View>
                )}
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Reported:</Text>
                  <Text style={styles.detailValue}>{selectedReport.createdAt}</Text>
                </View>
              </View>

              <View style={styles.actions}>
                <Button
                  label="Dismiss"
                  variant="outlined"
                  onPress={() => handleDismiss(selectedReport.id)}
                  fullWidth
                />
                <Button
                  label="Take Action"
                  onPress={() => handleTakeAction(selectedReport.id)}
                  fullWidth
                />
              </View>
            </View>
          </View>
        )}
      </Modal>

      <Modal
        visible={showActionDialog}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setShowActionDialog(false)}
      >
        <View style={styles.dialogOverlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Take Action</Text>
            <Text style={styles.dialogMessage}>
              Are you sure you want to take action on this report? This will mark the
              report as reviewed.
            </Text>
            <View style={styles.dialogActions}>
              <TouchableOpacity
                style={styles.dialogButton}
                onPress={() => setShowActionDialog(false)}
                activeOpacity={0.7}
              >
                <Text style={styles.dialogButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.dialogButton, styles.dialogButtonPrimary]}
                onPress={confirmAction}
                activeOpacity={0.7}
              >
                <Text style={styles.dialogButtonTextPrimary}>Confirm</Text>
              </TouchableOpacity>
            </View>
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
  backButton: {
    padding: Spacing.xs,
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
  },
  title: {
    ...Typography.h2,
    color: Colors.primaryText,
  },
  placeholder: {
    width: 44,
  },
  list: {
    padding: Spacing.md,
  },
  reportCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  reportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reportInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  reportId: {
    ...Typography.bodyBold,
    color: Colors.primaryText,
  },
  reportTime: {
    ...Typography.small,
    color: Colors.secondaryText,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  pendingBadge: {
    backgroundColor: Colors.warning,
  },
  reviewedBadge: {
    backgroundColor: Colors.success,
  },
  dismissedBadge: {
    backgroundColor: Colors.secondaryText,
  },
  statusText: {
    ...Typography.small,
    color: Colors.surface,
    fontWeight: '600',
  },
  reportContent: {
    paddingLeft: 52,
  },
  reasonLabel: {
    ...Typography.captionBold,
    color: Colors.secondaryText,
    marginBottom: Spacing.xs,
  },
  reasonText: {
    ...Typography.body,
    color: Colors.primaryText,
  },
  postIdText: {
    ...Typography.caption,
    color: Colors.secondaryText,
    marginTop: Spacing.xs,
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
    marginBottom: Spacing.lg,
  },
  detailsContainer: {
    marginBottom: Spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  detailLabel: {
    ...Typography.body,
    color: Colors.secondaryText,
  },
  detailValue: {
    ...Typography.bodyBold,
    color: Colors.primaryText,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  dialogOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  dialog: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    width: '100%',
    maxWidth: 400,
    ...Shadows.lg,
  },
  dialogTitle: {
    ...Typography.h3,
    color: Colors.primaryText,
    marginBottom: Spacing.sm,
  },
  dialogMessage: {
    ...Typography.body,
    color: Colors.secondaryText,
    marginBottom: Spacing.lg,
  },
  dialogActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  dialogButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
  },
  dialogButtonPrimary: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  dialogButtonText: {
    ...Typography.bodyBold,
    color: Colors.primaryText,
  },
  dialogButtonTextPrimary: {
    ...Typography.bodyBold,
    color: Colors.surface,
  },
});

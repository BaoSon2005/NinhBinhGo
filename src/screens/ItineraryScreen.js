import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import {
  AppHeader,
  AppModal,
  Badge,
  Button,
  ScreenContainer,
  useToast,
} from '../components/common';
import { useItineraryDraft } from '../hooks/useItineraryDraft';
import { itineraryDraftService } from '../services/api/itineraryDraftService';
import { theme } from '../theme';

const transports = [
  { label: 'Xe máy', icon: 'bicycle-outline' },
  { label: 'Ô tô', icon: 'car-outline' },
];
const paces = ['Thư giãn', 'Cân bằng', 'Dày đặc'];
const budgets = ['Tiết kiệm', 'Tiêu chuẩn', 'Cao cấp'];

function ChoiceChip({ label, selected, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{label}</Text>
    </Pressable>
  );
}

export function ItineraryScreen() {
  const form = useItineraryDraft();
  const [savedDraft, setSavedDraft] = useState(null);
  const toast = useToast();

  const createDraft = () => {
    try {
      const result = itineraryDraftService.save(form.draft);
      setSavedDraft(result);
    } catch (error) {
      toast.show({ message: error.message, type: 'warning' });
    }
  };

  return (
    <ScreenContainer keyboardAware>
      <AppHeader brand subtitle="Cá nhân hóa từng ngày đi" title="Tạo lịch trình thông minh" />

      <View style={styles.banner}>
        <View style={styles.bannerShade} />
        <Ionicons color="#FFFFFF" name="sparkles" size={24} />
        <View style={styles.bannerCopy}>
          <Text style={styles.bannerEyebrow}>LỊCH TRÌNH RIÊNG CỦA BẠN</Text>
          <Text style={styles.bannerTitle}>Cân bằng trải nghiệm, thời gian và ngân sách</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Thời gian</Text>
      <View style={styles.row}>
        <View style={styles.fieldCard}>
          <Text style={styles.fieldLabel}>Ngày bắt đầu</Text>
          <View style={styles.fieldValueRow}>
            <Ionicons color={theme.colors.primary} name="calendar-outline" size={18} />
            <Text style={styles.fieldValue}>Hôm nay</Text>
          </View>
        </View>
        <View style={styles.fieldCard}>
          <Text style={styles.fieldLabel}>Số ngày</Text>
          <View style={styles.counter}>
            <Pressable
              accessibilityLabel="Giảm số ngày"
              hitSlop={8}
              onPress={() => form.setDays(form.days - 1)}
            >
              <Ionicons color={theme.colors.textMuted} name="remove-circle-outline" size={22} />
            </Pressable>
            <Text style={styles.counterText}>{form.days} ngày</Text>
            <Pressable
              accessibilityLabel="Tăng số ngày"
              hitSlop={8}
              onPress={() => form.setDays(form.days + 1)}
            >
              <Ionicons color={theme.colors.primary} name="add-circle" size={22} />
            </Pressable>
          </View>
        </View>
      </View>

      <View style={styles.groupCard}>
        <Text style={styles.sectionTitle}>Địa điểm chính</Text>
        <View style={styles.locationRow}>
          <Ionicons color={theme.colors.primary} name="location-outline" size={20} />
          <View style={styles.locationCopy}>
            <Text style={styles.fieldLabel}>Khu vực</Text>
            <Text style={styles.fieldValue}>Ninh Bình</Text>
          </View>
          <Ionicons color={theme.colors.textMuted} name="create-outline" size={18} />
        </View>
        <View style={styles.routePreview}>
          <View style={styles.routeDot} />
          <View style={styles.routeLine} />
          <Badge label="Tràng An" tone="neutral" />
          <Badge label="Hang Múa" tone="neutral" />
        </View>
        <Text style={styles.hint}>Lịch trình sẽ tự động tối ưu quãng đường di chuyển.</Text>
      </View>

      <View style={styles.groupCard}>
        <Text style={styles.sectionTitle}>Phương tiện</Text>
        <View style={styles.choiceColumn}>
          {transports.map((item) => {
            const selected = form.transport === item.label;
            return (
              <Pressable
                key={item.label}
                onPress={() => form.setTransport(item.label)}
                style={[styles.radioRow, selected && styles.radioRowSelected]}
              >
                <Ionicons color={theme.colors.primary} name={item.icon} size={19} />
                <Text style={styles.radioLabel}>{item.label}</Text>
                <Ionicons
                  color={selected ? theme.colors.primary : theme.colors.limestone}
                  name={selected ? 'radio-button-on' : 'radio-button-off'}
                  size={19}
                />
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.groupCard}>
        <Text style={styles.sectionTitle}>Nhịp độ</Text>
        <View style={styles.segmented}>
          {paces.map((pace) => (
            <ChoiceChip
              key={pace}
              label={pace}
              onPress={() => form.setPace(pace)}
              selected={form.pace === pace}
            />
          ))}
        </View>
      </View>

      <Text style={styles.sectionTitle}>Sở thích</Text>
      <View style={styles.chipsWrap}>
        {form.interests.map((interest) => (
          <ChoiceChip
            key={interest}
            label={interest}
            onPress={() => form.toggleInterest(interest)}
            selected={form.selectedInterests.includes(interest)}
          />
        ))}
      </View>

      <View style={styles.budgetCard}>
        <View>
          <Text style={styles.sectionTitle}>Ngân sách dự kiến</Text>
          <Text style={styles.hint}>Ước tính cho {form.days} ngày, chưa gồm vé máy bay.</Text>
        </View>
        <View style={styles.segmented}>
          {budgets.map((budget) => (
            <ChoiceChip
              key={budget}
              label={budget}
              onPress={() => form.setBudget(budget)}
              selected={form.budget === budget}
            />
          ))}
        </View>
      </View>

      <Button
        fullWidth
        leftIcon={<Ionicons color="#FFFFFF" name="sparkles" size={18} />}
        onPress={createDraft}
        size="lg"
        title="Tạo lịch trình tối ưu"
      />

      <AppModal
        footer={<Button fullWidth onPress={() => setSavedDraft(null)} title="Đã hiểu" />}
        onClose={() => setSavedDraft(null)}
        description="Bản nháp được lưu trên thiết bị và vẫn xem được khi mất mạng."
        title="Đã lưu yêu cầu lịch trình"
        visible={Boolean(savedDraft)}
      >
        {savedDraft ? (
          <View style={styles.summary}>
            <Text style={styles.summaryLine}>• {savedDraft.days} ngày tại Ninh Bình</Text>
            <Text style={styles.summaryLine}>
              • Di chuyển bằng {savedDraft.transport.toLowerCase()}
            </Text>
            <Text style={styles.summaryLine}>• Nhịp độ {savedDraft.pace.toLowerCase()}</Text>
            <Text style={styles.summaryLine}>
              • Mức ngân sách {savedDraft.budget.toLowerCase()}
            </Text>
          </View>
        ) : null}
      </AppModal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  banner: {
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.lg,
    flexDirection: 'row',
    gap: theme.spacing[3],
    marginBottom: theme.spacing[5],
    marginTop: theme.spacing[2],
    minHeight: 104,
    overflow: 'hidden',
    padding: theme.spacing[4],
  },
  bannerShade: {
    backgroundColor: 'rgba(233,185,73,0.18)',
    borderRadius: 80,
    height: 150,
    position: 'absolute',
    right: -30,
    top: -60,
    width: 150,
  },
  bannerCopy: { flex: 1 },
  bannerEyebrow: {
    color: '#E8F5EF',
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.caption,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontFamily: theme.typography.family.bold,
    fontSize: theme.typography.size.body,
    lineHeight: theme.typography.lineHeight.body,
    marginTop: theme.spacing[1],
  },
  sectionTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.bodySmall,
    marginBottom: theme.spacing[2],
  },
  row: { flexDirection: 'row', gap: theme.spacing[3], marginBottom: theme.spacing[3] },
  fieldCard: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flex: 1,
    padding: theme.spacing[3],
  },
  fieldLabel: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
  },
  fieldValueRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing[2],
    marginTop: 6,
  },
  fieldValue: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.bodySmall,
  },
  counter: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing[2],
    justifyContent: 'space-between',
    marginTop: 5,
  },
  counterText: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.bodySmall,
  },
  groupCard: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    marginBottom: theme.spacing[3],
    padding: theme.spacing[4],
  },
  locationRow: {
    alignItems: 'center',
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: theme.spacing[3],
    padding: theme.spacing[3],
  },
  locationCopy: { flex: 1 },
  routePreview: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing[2],
    marginTop: theme.spacing[3],
  },
  routeDot: { backgroundColor: theme.colors.secondary, borderRadius: 10, height: 10, width: 10 },
  routeLine: { backgroundColor: theme.colors.border, height: 2, width: 24 },
  hint: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    lineHeight: theme.typography.lineHeight.caption,
    marginTop: theme.spacing[2],
  },
  choiceColumn: { gap: theme.spacing[2] },
  radioRow: {
    alignItems: 'center',
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: theme.spacing[2],
    minHeight: 42,
    paddingHorizontal: theme.spacing[3],
  },
  radioRowSelected: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },
  radioLabel: {
    color: theme.colors.text,
    flex: 1,
    fontFamily: theme.typography.family.medium,
    fontSize: theme.typography.size.bodySmall,
  },
  segmented: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
  chip: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.full,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 34,
    paddingHorizontal: theme.spacing[3],
  },
  chipSelected: {
    backgroundColor: theme.colors.primaryDark,
    borderColor: theme.colors.primaryDark,
  },
  chipText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.medium,
    fontSize: theme.typography.size.caption,
  },
  chipTextSelected: { color: '#FFFFFF' },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[2],
    marginBottom: theme.spacing[4],
  },
  budgetCard: {
    backgroundColor: theme.colors.secondarySoft,
    borderRadius: theme.radius.lg,
    gap: theme.spacing[3],
    marginBottom: theme.spacing[4],
    padding: theme.spacing[4],
  },
  summary: { gap: theme.spacing[2] },
  summaryLine: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.bodySmall,
    lineHeight: theme.typography.lineHeight.bodySmall,
  },
});

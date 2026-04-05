import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useApp } from "@/context/AppContext";
import { Chip } from "@/components/Chip";

const PERIODS = ["Week", "Month", "3 Months", "All time"];

const CHART_BARS = [
  { day: "Mon", pct: 0.45 },
  { day: "Tue", pct: 0.62 },
  { day: "Wed", pct: 0.55 },
  { day: "Thu", pct: 0.78 },
  { day: "Fri", pct: 1.0, isToday: true },
  { day: "Sat", pct: 0.88 },
  { day: "Sun", pct: 0.70 },
];

function StarRating({ rating }: { rating: number }) {
  const colors = useColors();
  const full = Math.floor(rating);
  const partial = rating - full;
  return (
    <Text style={{ color: colors.amber, fontSize: 11, letterSpacing: -2 }}>
      {"★".repeat(full)}
      {partial >= 0.5 ? "★" : ""}
    </Text>
  );
}

export default function HistoryScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { historyOrders, selectedPeriod, setSelectedPeriod } = useApp();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    header: {
      backgroundColor: colors.bg2,
      paddingTop: topPad,
      paddingHorizontal: 18,
      paddingBottom: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    headerTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.white,
      fontFamily: "Inter_600SemiBold",
    },
    banner: {
      margin: 16,
      backgroundColor: colors.bg2,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 14,
      padding: 18,
    },
    bannerRow: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between" },
    bannerPeriod: { fontSize: 11, color: colors.text2, marginBottom: 4, fontFamily: "Inter_400Regular" },
    bannerAmount: {
      fontSize: 28,
      fontWeight: "500",
      color: colors.amberLight,
      fontFamily: "Inter_500Medium",
      letterSpacing: -0.5,
    },
    bannerChange: { fontSize: 11.5, color: colors.tealLight, marginTop: 4, fontFamily: "Inter_400Regular" },
    bannerRight: { alignItems: "flex-end" },
    bannerRightLabel: { fontSize: 11, color: colors.text2, marginBottom: 4, fontFamily: "Inter_400Regular" },
    bannerOrders: {
      fontSize: 22,
      fontWeight: "500",
      color: colors.white,
      fontFamily: "Inter_500Medium",
    },
    bannerAvg: { fontSize: 11, color: colors.tealLight, fontFamily: "Inter_400Regular" },
    pillsRow: { flexDirection: "row", gap: 6, marginTop: 14, flexWrap: "wrap" },
    periodTabs: { flexDirection: "row", gap: 6, paddingHorizontal: 18, marginBottom: 16 },
    periodTab: {
      paddingHorizontal: 14,
      paddingVertical: 7,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border,
    },
    periodTabText: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.text2,
      fontFamily: "Inter_600SemiBold",
    },
    chartWrap: { paddingHorizontal: 18, marginBottom: 16 },
    chartBars: { flexDirection: "row", alignItems: "flex-end", height: 80, gap: 8 },
    barCol: { flex: 1 },
    bar: {
      borderRadius: 4,
      borderTopLeftRadius: 4,
      borderTopRightRadius: 4,
      backgroundColor: colors.bg3,
      borderWidth: 1,
      borderColor: colors.border,
    },
    barLbl: {
      textAlign: "center",
      fontSize: 9.5,
      color: colors.text3,
      marginTop: 5,
      fontFamily: "Inter_400Regular",
    },
    sTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.white,
      fontFamily: "Inter_600SemiBold",
      paddingHorizontal: 18,
      paddingVertical: 12,
    },
    histCard: {
      backgroundColor: colors.card,
      borderTopWidth: 1,
      borderBottomWidth: 1,
      borderColor: colors.border,
    },
    histRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      paddingHorizontal: 18,
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    histIcon: {
      width: 44,
      height: 44,
      borderRadius: 9,
      backgroundColor: colors.bg3,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    histIconText: { fontSize: 20 },
    histInfo: { flex: 1 },
    histOrder: {
      fontSize: 14,
      fontWeight: "500",
      color: colors.white,
      fontFamily: "Inter_500Medium",
      marginBottom: 2,
    },
    histSub: {
      fontSize: 12,
      color: colors.text2,
      fontFamily: "Inter_400Regular",
    },
    histMeta: { alignItems: "flex-end" },
    histAmount: {
      fontSize: 14,
      fontWeight: "500",
      color: colors.amberLight,
      fontFamily: "Inter_500Medium",
      marginBottom: 3,
    },
    histRating: {
      flexDirection: "row",
      alignItems: "center",
      gap: 3,
    },
    histRatingText: {
      fontSize: 11,
      color: colors.text2,
      fontFamily: "Inter_400Regular",
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>History & earnings</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Earnings Banner */}
        <View style={styles.banner}>
          <View style={styles.bannerRow}>
            <View>
              <Text style={styles.bannerPeriod}>This week's earnings</Text>
              <Text style={styles.bannerAmount}>₹24,840</Text>
              <Text style={styles.bannerChange}>↑ 18% vs last week</Text>
            </View>
            <View style={styles.bannerRight}>
              <Text style={styles.bannerRightLabel}>Orders</Text>
              <Text style={styles.bannerOrders}>148</Text>
              <Text style={styles.bannerAvg}>avg ₹167/order</Text>
            </View>
          </View>
          <View style={styles.pillsRow}>
            <Chip label="₹8,240 Mon" variant="teal" small />
            <Chip label="₹4,120 tips" variant="amber" small />
            <Chip label="₹1,200 bonus" variant="purple" small />
          </View>
        </View>

        {/* Period Tabs */}
        <View style={styles.periodTabs}>
          {PERIODS.map((p) => (
            <Pressable
              key={p}
              style={[
                styles.periodTab,
                selectedPeriod === p && {
                  backgroundColor: colors.amber,
                  borderColor: colors.amber,
                },
              ]}
              onPress={() => setSelectedPeriod(p)}
            >
              <Text
                style={[
                  styles.periodTabText,
                  selectedPeriod === p && { color: "#fff" },
                ]}
              >
                {p}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Mini chart */}
        <View style={styles.chartWrap}>
          <View style={styles.chartBars}>
            {CHART_BARS.map((bar) => (
              <View key={bar.day} style={styles.barCol}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: `${bar.pct * 100}%` as any,
                      backgroundColor: bar.isToday ? colors.amber : colors.bg3,
                      borderColor: bar.isToday ? colors.amber : colors.border,
                    },
                  ]}
                />
                <Text
                  style={[
                    styles.barLbl,
                    bar.isToday && { color: colors.amber },
                  ]}
                >
                  {bar.day}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.sTitle}>Recent orders</Text>
        <View style={styles.histCard}>
          {historyOrders.map((order, i) => (
            <View
              key={order.id}
              style={[
                styles.histRow,
                i === historyOrders.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <View style={styles.histIcon}>
                <Text style={styles.histIconText}>{order.dishIcon}</Text>
              </View>
              <View style={styles.histInfo}>
                <Text style={styles.histOrder}>{order.dishName}</Text>
                <Text style={styles.histSub}>
                  #{order.orderNumber} · {order.customerName} · {order.time}
                </Text>
              </View>
              <View style={styles.histMeta}>
                <Text style={styles.histAmount}>₹{order.amount}</Text>
                <View style={styles.histRating}>
                  <StarRating rating={order.rating} />
                  <Text style={styles.histRatingText}>{order.rating.toFixed(1)}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
        <View style={{ height: Platform.OS === "web" ? 100 : 80 }} />
      </ScrollView>
    </View>
  );
}

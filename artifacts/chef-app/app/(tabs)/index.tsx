import React, { useState } from "react";
import {
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { useApp } from "@/context/AppContext";
import { Toast } from "@/components/Toast";
import { useToast } from "@/hooks/useToast";
import { Chip } from "@/components/Chip";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";

const DISH_PERFORMANCE = [
  { name: "Chicken Biryani", barPct: 90, orders: 142, rating: 4.9, sales: "₹4,544" },
  { name: "Dal Makhani", barPct: 65, orders: 89, rating: 4.7, sales: "₹2,136" },
  { name: "Seekh Kebab", barPct: 48, orders: 61, rating: 4.8, sales: "₹1,708" },
];

const EARN_BARS = [
  { day: "Mon", pct: 0.55, isToday: false },
  { day: "Tue", pct: 0.70, isToday: false },
  { day: "Wed", pct: 0.85, isToday: false },
  { day: "Thu", pct: 0.90, isToday: false },
  { day: "Fri", pct: 1.0, isToday: true },
];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isOnline, setIsOnline, orders } = useApp();
  const { message, visible, showToast } = useToast();
  const router = useRouter();
  const [notifPressed, setNotifPressed] = useState(false);

  const newOrders = orders.filter((o) => o.status === "new");
  const cookingOrders = orders.filter((o) => o.status === "cooking");
  const readyOrders = orders.filter((o) => o.status === "ready");
  const activeCount = newOrders.length + cookingOrders.length + readyOrders.length;

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    topbar: {
      backgroundColor: "rgba(14,15,12,0.97)",
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      paddingHorizontal: 18,
      paddingTop: topPad,
      paddingBottom: 12,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    logoText: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.white,
      fontFamily: "Inter_700Bold",
      letterSpacing: -0.2,
    },
    logoAccent: {
      color: colors.amber,
      fontStyle: "italic",
    },
    topbarRight: { flexDirection: "row", alignItems: "center", gap: 10 },
    statusBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 5,
      borderRadius: 20,
      borderWidth: 1,
    },
    statusDot: {
      width: 7,
      height: 7,
      borderRadius: 4,
    },
    statusLbl: {
      fontSize: 11.5,
      fontWeight: "600",
      fontFamily: "Inter_600SemiBold",
    },
    notifBtn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.bg3,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    notifDot: {
      position: "absolute",
      top: 5,
      right: 5,
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: colors.amber,
      borderWidth: 1.5,
      borderColor: colors.bg,
    },
    scroll: { flex: 1 },
    hero: {
      backgroundColor: colors.bg2,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      padding: 20,
      paddingBottom: 22,
    },
    heroTop: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 18,
    },
    heroGreet: { fontSize: 12, color: colors.text2, marginBottom: 3, fontFamily: "Inter_400Regular" },
    heroName: {
      fontSize: 22,
      fontWeight: "700",
      color: colors.white,
      fontFamily: "Inter_700Bold",
      letterSpacing: -0.2,
    },
    avatar: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: colors.amber,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: "rgba(255,255,255,0.1)",
    },
    avatarText: {
      fontSize: 18,
      fontWeight: "700",
      color: "#fff",
      fontFamily: "Inter_700Bold",
    },
    earningsCard: {
      backgroundColor: colors.bg3,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 14,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    earnLabel: { fontSize: 11, color: colors.text2, marginBottom: 4, fontFamily: "Inter_400Regular" },
    earnAmount: {
      fontSize: 30,
      fontWeight: "500",
      color: colors.amberLight,
      fontFamily: "Inter_500Medium",
      letterSpacing: -0.6,
    },
    earnSub: { fontSize: 11, color: colors.text3, marginTop: 2, fontFamily: "Inter_400Regular" },
    earnBars: { gap: 6, alignItems: "flex-end" },
    earnBarRow: { flexDirection: "row", alignItems: "center", gap: 8 },
    earnBarLbl: { fontSize: 10, color: colors.text2, width: 20, textAlign: "right", fontFamily: "Inter_400Regular" },
    earnBarTrack: {
      width: 70,
      height: 5,
      borderRadius: 3,
      backgroundColor: colors.bg4,
      overflow: "hidden",
    },
    section: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 14 },
    sTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.white,
      fontFamily: "Inter_600SemiBold",
      letterSpacing: -0.2,
    },
    sTitleRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 14,
    },
    seeAll: { fontSize: 11.5, fontWeight: "500", color: colors.amber, fontFamily: "Inter_500Medium" },
    seeAllRow: { flexDirection: "row", alignItems: "center", gap: 8 },
    liveStrip: { paddingHorizontal: 18, gap: 10 },
    liveCard: {
      width: 140,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 14,
      padding: 14,
    },
    liveTime: {
      fontSize: 20,
      fontWeight: "500",
      color: colors.white,
      fontFamily: "Inter_500Medium",
      marginBottom: 4,
    },
    liveName: {
      fontSize: 12,
      color: colors.text2,
      marginBottom: 8,
      fontFamily: "Inter_400Regular",
    },
    qaGrid: {
      paddingHorizontal: 18,
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 10,
    },
    qaCard: {
      width: "47.5%",
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 14,
      padding: 16,
      gap: 10,
    },
    qaIconBox: {
      width: 38,
      height: 38,
      borderRadius: 9,
      alignItems: "center",
      justifyContent: "center",
    },
    qaTitle: {
      fontSize: 13.5,
      fontWeight: "600",
      color: colors.white,
      fontFamily: "Inter_600SemiBold",
    },
    qaSub: { fontSize: 11, color: colors.text2, fontFamily: "Inter_400Regular" },
    dishCard: {
      backgroundColor: colors.card,
      borderTopWidth: 1,
      borderBottomWidth: 1,
      borderColor: colors.border,
    },
    dishRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      paddingHorizontal: 18,
      paddingVertical: 13,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    dishIconBox: {
      width: 42,
      height: 42,
      borderRadius: 9,
      backgroundColor: colors.bg3,
      alignItems: "center",
      justifyContent: "center",
    },
    dishIconText: { fontSize: 22 },
    dishInfo: { flex: 1 },
    dishName: {
      fontSize: 13.5,
      fontWeight: "500",
      color: colors.white,
      fontFamily: "Inter_500Medium",
      marginBottom: 4,
    },
    dishBarTrack: {
      height: 4,
      backgroundColor: colors.bg4,
      borderRadius: 2,
      marginBottom: 3,
      overflow: "hidden",
    },
    dishBarFill: { height: "100%", borderRadius: 2, backgroundColor: colors.amber },
    dishMeta: { fontSize: 11, color: colors.text2, fontFamily: "Inter_400Regular" },
    dishSales: {
      fontSize: 13,
      fontWeight: "500",
      color: colors.amberLight,
      fontFamily: "Inter_500Medium",
    },
    metricsGrid: {
      paddingHorizontal: 18,
      flexDirection: "row",
      gap: 10,
      marginBottom: 14,
    },
    metricCard: {
      flex: 1,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 14,
      padding: 16,
    },
    metricIconBox: {
      width: 34,
      height: 34,
      borderRadius: 9,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 12,
    },
    metricVal: {
      fontSize: 22,
      fontWeight: "500",
      color: colors.white,
      fontFamily: "Inter_500Medium",
      lineHeight: 22,
      marginBottom: 3,
    },
    metricLbl: { fontSize: 11, color: colors.text2, fontFamily: "Inter_400Regular" },
    metricDelta: {
      fontSize: 10.5,
      fontWeight: "600",
      color: colors.tealLight,
      marginTop: 6,
      fontFamily: "Inter_600SemiBold",
    },
  });

  return (
    <View style={styles.container}>
      {/* Topbar */}
      <View style={styles.topbar}>
        <Text style={styles.logoText}>
          Kitchen<Text style={styles.logoAccent}>OS</Text>
        </Text>
        <View style={styles.topbarRight}>
          <Pressable
            style={[
              styles.statusBtn,
              {
                backgroundColor: isOnline ? colors.tealBg : colors.redBg,
                borderColor: isOnline ? "rgba(29,158,117,0.25)" : "rgba(224,82,82,0.25)",
              },
            ]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setIsOnline(!isOnline);
              showToast(
                isOnline ? "You are offline — orders paused" : "You are now online — accepting orders"
              );
            }}
          >
            <View
              style={[
                styles.statusDot,
                { backgroundColor: isOnline ? colors.teal : colors.red },
              ]}
            />
            <Text
              style={[
                styles.statusLbl,
                { color: isOnline ? colors.tealLight : "#F08080" },
              ]}
            >
              {isOnline ? "Online" : "Offline"}
            </Text>
          </Pressable>
          <Pressable
            style={styles.notifBtn}
            onPress={() => showToast("2 new notifications")}
          >
            <Feather name="bell" size={16} color={colors.text2} />
            <View style={styles.notifDot} />
          </Pressable>
        </View>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroGreet}>Good afternoon, Chef</Text>
              <Text style={styles.heroName}>Priya Menon</Text>
            </View>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>PM</Text>
            </View>
          </View>
          <View style={styles.earningsCard}>
            <View>
              <Text style={styles.earnLabel}>Today's earnings</Text>
              <Text style={styles.earnAmount}>₹3,840</Text>
              <Text style={styles.earnSub}>+₹420 from yesterday</Text>
            </View>
            <View style={styles.earnBars}>
              {EARN_BARS.map((bar) => (
                <View key={bar.day} style={styles.earnBarRow}>
                  <Text
                    style={[
                      styles.earnBarLbl,
                      bar.isToday && { color: colors.amber },
                    ]}
                  >
                    {bar.day}
                  </Text>
                  <View style={styles.earnBarTrack}>
                    <View
                      style={[
                        { width: `${bar.pct * 100}%`, height: "100%", borderRadius: 3 },
                        { backgroundColor: bar.isToday ? colors.amber : colors.text3 },
                      ]}
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Metrics */}
        <View style={[styles.section, { paddingBottom: 0 }]}>
          <View style={styles.metricsGrid}>
            <View style={styles.metricCard}>
              <View style={[styles.metricIconBox, { backgroundColor: colors.amberBg }]}>
                <Feather name="clipboard" size={16} color={colors.amber} />
              </View>
              <Text style={styles.metricVal}>24</Text>
              <Text style={styles.metricLbl}>Orders today</Text>
              <Text style={styles.metricDelta}>↑ 4 more</Text>
            </View>
            <View style={styles.metricCard}>
              <View style={[styles.metricIconBox, { backgroundColor: colors.tealBg }]}>
                <Ionicons name="star-outline" size={16} color={colors.teal} />
              </View>
              <Text style={styles.metricVal}>4.8</Text>
              <Text style={styles.metricLbl}>Avg rating</Text>
              <Text style={styles.metricDelta}>↑ 0.1</Text>
            </View>
            <View style={styles.metricCard}>
              <View style={[styles.metricIconBox, { backgroundColor: colors.purpleBg }]}>
                <Feather name="clock" size={16} color={colors.purple} />
              </View>
              <Text style={styles.metricVal}>18m</Text>
              <Text style={styles.metricLbl}>Avg prep</Text>
              <Text style={[styles.metricDelta, { color: colors.tealLight }]}>↓ 2m faster</Text>
            </View>
          </View>
        </View>

        {/* Live orders */}
        <View style={styles.section}>
          <View style={styles.sTitleRow}>
            <Text style={styles.sTitle}>Live orders</Text>
            <View style={styles.seeAllRow}>
              <Chip label={`${activeCount} active`} variant="coral" small />
              <Pressable onPress={() => router.push("/(tabs)/orders")}>
                <Text style={styles.seeAll}>View all</Text>
              </Pressable>
            </View>
          </View>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.liveStrip, { paddingBottom: 4 }]}
        >
          {orders
            .filter((o) => ["new", "cooking", "ready"].includes(o.status))
            .map((order) => {
              const isUrgent = order.urgentMinutes != null && order.urgentMinutes < 6;
              const isNew = order.status === "new" && !isUrgent;
              return (
                <Pressable
                  key={order.id}
                  style={[
                    styles.liveCard,
                    isUrgent && {
                      borderColor: "rgba(224,82,82,0.4)",
                      backgroundColor: colors.redBg,
                    },
                    isNew && order.urgentMinutes == null && {
                      borderColor: "rgba(212,135,58,0.4)",
                      backgroundColor: colors.amberBg,
                    },
                  ]}
                  onPress={() => router.push("/(tabs)/orders")}
                >
                  <Text
                    style={[
                      styles.liveTime,
                      isUrgent && { color: colors.red },
                      order.status === "cooking" && { color: colors.amberLight },
                    ]}
                  >
                    {order.urgentMinutes
                      ? `${String(order.urgentMinutes).padStart(2, "0")}:${String(12).padStart(2, "0")}`
                      : order.status === "new"
                      ? "New"
                      : `${order.status === "cooking" ? "12:30" : "22:00"}`}
                  </Text>
                  <Text style={styles.liveName} numberOfLines={1}>
                    {order.customerName.split(" ")[0]} · #{order.orderNumber.split("-")[1]}
                  </Text>
                  {isUrgent ? (
                    <Chip label="Urgent!" variant="red" small />
                  ) : order.status === "cooking" ? (
                    <Chip label="Cooking" variant="teal" small />
                  ) : order.status === "new" ? (
                    <Chip label="Confirm?" variant="amber" small />
                  ) : (
                    <Chip label="Pending" variant="gray" small />
                  )}
                </Pressable>
              );
            })}
        </ScrollView>

        {/* Quick actions */}
        <View style={[styles.section, { paddingBottom: 12 }]}>
          <Text style={styles.sTitle}>Quick actions</Text>
        </View>
        <View style={[styles.qaGrid, { paddingBottom: 20 }]}>
          <Pressable
            style={styles.qaCard}
            onPress={() => router.push("/(tabs)/menu")}
          >
            <View style={[styles.qaIconBox, { backgroundColor: colors.amberBg }]}>
              <Feather name="layers" size={18} color={colors.amber} />
            </View>
            <View>
              <Text style={styles.qaTitle}>Manage menu</Text>
              <Text style={styles.qaSub}>8 active dishes</Text>
            </View>
          </Pressable>
          <Pressable
            style={styles.qaCard}
            onPress={() => showToast("Inventory check opened")}
          >
            <View style={[styles.qaIconBox, { backgroundColor: colors.coralBg }]}>
              <Feather name="package" size={18} color={colors.coral} />
            </View>
            <View>
              <Text style={styles.qaTitle}>Inventory</Text>
              <Text style={[styles.qaSub, { color: colors.coral }]}>2 items low</Text>
            </View>
          </Pressable>
          <Pressable
            style={styles.qaCard}
            onPress={() => router.push("/(tabs)/history")}
          >
            <View style={[styles.qaIconBox, { backgroundColor: colors.tealBg }]}>
              <Feather name="dollar-sign" size={18} color={colors.teal} />
            </View>
            <View>
              <Text style={styles.qaTitle}>Earnings</Text>
              <Text style={styles.qaSub}>₹24.8k this week</Text>
            </View>
          </Pressable>
          <Pressable
            style={styles.qaCard}
            onPress={() => showToast("Ghost menu opened — 2 secret dishes")}
          >
            <View style={[styles.qaIconBox, { backgroundColor: colors.purpleBg }]}>
              <Feather name="message-square" size={18} color={colors.purple} />
            </View>
            <View>
              <Text style={styles.qaTitle}>Ghost menu</Text>
              <Text style={styles.qaSub}>2 secret dishes</Text>
            </View>
          </Pressable>
        </View>

        {/* Dish performance */}
        <View style={[styles.section, { paddingBottom: 12 }]}>
          <View style={styles.sTitleRow}>
            <Text style={styles.sTitle}>Dish performance</Text>
            <Text style={styles.seeAll}>This week</Text>
          </View>
        </View>
        <View style={styles.dishCard}>
          {DISH_PERFORMANCE.map((dish, i) => (
            <View
              key={dish.name}
              style={[
                styles.dishRow,
                i === DISH_PERFORMANCE.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <View style={styles.dishIconBox}>
                <Text style={styles.dishIconText}>
                  {["🍛", "🥘", "🍢"][i]}
                </Text>
              </View>
              <View style={styles.dishInfo}>
                <Text style={styles.dishName}>{dish.name}</Text>
                <View style={styles.dishBarTrack}>
                  <View style={[styles.dishBarFill, { width: `${dish.barPct}%` }]} />
                </View>
                <Text style={styles.dishMeta}>
                  {dish.orders} orders · ★ {dish.rating}
                </Text>
              </View>
              <Text style={styles.dishSales}>{dish.sales}</Text>
            </View>
          ))}
        </View>
        <View style={{ height: Platform.OS === "web" ? 100 : 80 }} />
      </ScrollView>
      <Toast message={message} visible={visible} />
    </View>
  );
}

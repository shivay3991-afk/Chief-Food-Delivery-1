import * as Haptics from "expo-haptics";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useApp, MenuItem } from "@/context/AppContext";
import { Toast } from "@/components/Toast";
import { useToast } from "@/hooks/useToast";
import { Chip } from "@/components/Chip";

function MenuItemCard({
  item,
  onToggle,
  onEdit,
}: {
  item: MenuItem;
  onToggle: () => void;
  onEdit: () => void;
}) {
  const colors = useColors();

  const styles = StyleSheet.create({
    card: {
      marginHorizontal: 18,
      marginBottom: 8,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderRadius: 14,
      overflow: "hidden",
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      padding: 14,
      paddingLeft: 16,
    },
    iconBox: {
      width: 52,
      height: 52,
      borderRadius: 9,
      backgroundColor: colors.bg3,
      alignItems: "center",
      justifyContent: "center",
    },
    iconText: { fontSize: 26 },
    info: { flex: 1 },
    nameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
    name: {
      fontSize: 15,
      fontWeight: "600",
      color: colors.white,
      fontFamily: "Inter_600SemiBold",
    },
    ghostBadge: {
      paddingHorizontal: 9,
      paddingVertical: 3,
      borderRadius: 20,
      backgroundColor: colors.purpleBg,
      borderWidth: 1,
      borderColor: "rgba(139,124,246,0.25)",
    },
    ghostBadgeText: {
      fontSize: 10,
      fontWeight: "600",
      color: "#B4AAFB",
      fontFamily: "Inter_600SemiBold",
    },
    priceRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 4 },
    price: {
      fontSize: 14,
      fontWeight: "500",
      color: colors.amberLight,
      fontFamily: "Inter_500Medium",
    },
    controls: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 10,
      backgroundColor: colors.bg2,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      gap: 8,
    },
    rating: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    ratingText: {
      fontSize: 12,
      color: colors.text2,
      fontFamily: "Inter_400Regular",
    },
    ordersText: {
      fontSize: 11,
      color: colors.text3,
      fontFamily: "Inter_400Regular",
      flex: 1,
      marginLeft: 4,
    },
    editBtn: {
      height: 28,
      paddingHorizontal: 10,
      borderRadius: 6,
      backgroundColor: colors.bg3,
      borderWidth: 1,
      borderColor: colors.border2,
      alignItems: "center",
      justifyContent: "center",
    },
    editBtnText: {
      fontSize: 11,
      fontWeight: "500",
      color: colors.text,
      fontFamily: "Inter_500Medium",
    },
  });

  return (
    <View
      style={[
        styles.card,
        item.isGhost && { borderColor: "rgba(139,124,246,0.3)" },
        !item.isAvailable && { opacity: 0.6 },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <Text style={styles.iconText}>{item.icon}</Text>
        </View>
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, !item.isAvailable && { color: colors.text2 }]}>
              {item.name}
            </Text>
            {item.isGhost && (
              <View style={styles.ghostBadge}>
                <Text style={styles.ghostBadgeText}>Ghost</Text>
              </View>
            )}
          </View>
          <View style={styles.priceRow}>
            <Text style={[styles.price, !item.isAvailable && { color: colors.text3 }]}>
              ₹{item.price}
            </Text>
            {item.badge && (
              <Chip
                label={item.badge}
                variant={
                  item.badge === "Top seller"
                    ? "amber"
                    : item.badge === "Low stock"
                    ? "red"
                    : "gray"
                }
                small
              />
            )}
            {item.isGhost && item.ghostUnlock && (
              <Chip label={`${item.ghostUnlock}+ orders unlock`} variant="purple" small />
            )}
          </View>
        </View>
        <Switch
          value={item.isAvailable}
          onValueChange={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onToggle();
          }}
          trackColor={{ false: colors.bg4, true: colors.teal }}
          thumbColor="#fff"
        />
      </View>
      {!item.isGhost && (
        <View style={styles.controls}>
          <View style={styles.rating}>
            <Feather name="star" size={11} color={colors.amber} />
            <Text style={styles.ratingText}>
              {item.isGhost ? "" : item.rating.toFixed(1)}
            </Text>
          </View>
          {item.loyalCustomers ? (
            <Text style={[styles.ordersText, { color: colors.purple }]}>
              {item.loyalCustomers} loyal customers
            </Text>
          ) : (
            <Text style={styles.ordersText}>{item.ordersThisWeek} orders this week</Text>
          )}
          <TouchableOpacity style={styles.editBtn} onPress={onEdit} activeOpacity={0.8}>
            <Text style={styles.editBtnText}>Edit</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

export default function MenuScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { menuItems, toggleMenuItem } = useApp();
  const { message, visible, showToast } = useToast();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const activeItems = menuItems.filter((m) => m.isAvailable && !m.isGhost);
  const pausedItems = menuItems.filter((m) => !m.isAvailable);
  const ghostItems = menuItems.filter((m) => m.isGhost);
  const bestsellers = activeItems.slice(0, 3);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    header: {
      backgroundColor: colors.bg2,
      paddingTop: topPad,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      paddingHorizontal: 18,
      paddingBottom: 16,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    headerTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.white,
      fontFamily: "Inter_600SemiBold",
    },
    addBtn: {
      height: 34,
      paddingHorizontal: 14,
      borderRadius: 20,
      backgroundColor: colors.amber,
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "row",
      gap: 5,
    },
    addBtnText: {
      fontSize: 12,
      fontWeight: "600",
      color: "#fff",
      fontFamily: "Inter_600SemiBold",
    },
    statsRow: {
      flexDirection: "row",
      gap: 8,
      paddingHorizontal: 18,
      paddingVertical: 16,
    },
    sectionLabel: {
      paddingHorizontal: 18,
      paddingTop: 8,
      paddingBottom: 6,
      fontSize: 10,
      fontWeight: "700",
      letterSpacing: 1.2,
      textTransform: "uppercase",
      color: colors.text3,
      fontFamily: "Inter_700Bold",
    },
    alertsSection: { paddingHorizontal: 18, paddingBottom: 12 },
    alertsTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.white,
      fontFamily: "Inter_600SemiBold",
      paddingVertical: 12,
      paddingHorizontal: 0,
    },
    alert: {
      borderWidth: 1,
      borderRadius: 9,
      padding: 14,
      paddingHorizontal: 16,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      marginBottom: 8,
    },
    alertIcon: { fontSize: 22 },
    alertInfo: { flex: 1 },
    alertTitle: {
      fontSize: 13.5,
      fontWeight: "500",
      color: colors.white,
      fontFamily: "Inter_500Medium",
      marginBottom: 2,
    },
    alertSub: { fontSize: 12, color: colors.text2, fontFamily: "Inter_400Regular" },
    alertBtn: {
      height: 32,
      paddingHorizontal: 12,
      borderRadius: 6,
      alignItems: "center",
      justifyContent: "center",
    },
    alertBtnText: {
      fontSize: 11.5,
      fontWeight: "600",
      fontFamily: "Inter_600SemiBold",
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Menu manager</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => showToast("Add new dish opened")}
          activeOpacity={0.8}
        >
          <Feather name="plus" size={14} color="#fff" />
          <Text style={styles.addBtnText}>Add dish</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.statsRow}>
          <Chip label={`${activeItems.length} active`} variant="teal" />
          <Chip label={`${pausedItems.length} paused`} variant="gray" />
          <Chip label={`${ghostItems.length} ghost`} variant="purple" />
        </View>

        <Text style={styles.sectionLabel}>Bestsellers</Text>
        {bestsellers.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            onToggle={() => {
              toggleMenuItem(item.id);
              showToast(item.isAvailable ? "Dish paused — hidden from customers" : "Dish is now available");
            }}
            onEdit={() => showToast(`Edit ${item.name} opened`)}
          />
        ))}

        {ghostItems.length > 0 && (
          <>
            <View style={{ paddingHorizontal: 18, paddingTop: 8, paddingBottom: 6 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <Text style={styles.sectionLabel}>Ghost menu</Text>
                <View style={{
                  paddingHorizontal: 7, paddingVertical: 2, borderRadius: 10,
                  backgroundColor: colors.purpleBg
                }}>
                  <Text style={{ fontSize: 9, color: colors.purple, fontFamily: "Inter_600SemiBold" }}>
                    Loyal customers only
                  </Text>
                </View>
              </View>
            </View>
            {ghostItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onToggle={() => toggleMenuItem(item.id)}
                onEdit={() => showToast(`Edit ghost dish`)}
              />
            ))}
          </>
        )}

        {pausedItems.length > 0 && (
          <>
            <Text style={styles.sectionLabel}>Paused</Text>
            {pausedItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onToggle={() => {
                  toggleMenuItem(item.id);
                  showToast("Dish is now available");
                }}
                onEdit={() => showToast(`Edit ${item.name} opened`)}
              />
            ))}
          </>
        )}

        {/* Inventory alerts */}
        <View style={styles.alertsSection}>
          <Text style={[styles.alertsTitle, { paddingHorizontal: 0 }]}>Inventory alerts</Text>
          <View
            style={[
              styles.alert,
              { backgroundColor: colors.redBg, borderColor: "rgba(224,82,82,0.3)" },
            ]}
          >
            <Text style={styles.alertIcon}>🦐</Text>
            <View style={styles.alertInfo}>
              <Text style={styles.alertTitle}>Prawns running low</Text>
              <Text style={styles.alertSub}>Estimated 2 more orders</Text>
            </View>
            <TouchableOpacity
              style={[styles.alertBtn, { backgroundColor: colors.bg3 }]}
              onPress={() => showToast("Reorder request sent")}
              activeOpacity={0.8}
            >
              <Text style={[styles.alertBtnText, { color: colors.text }]}>Reorder</Text>
            </TouchableOpacity>
          </View>

          <View
            style={[
              styles.alert,
              { backgroundColor: colors.amberBg, borderColor: "rgba(212,135,58,0.3)" },
            ]}
          >
            <Text style={styles.alertIcon}>🥛</Text>
            <View style={styles.alertInfo}>
              <Text style={styles.alertTitle}>Full cream milk</Text>
              <Text style={styles.alertSub}>Expiring in 2 days · Auto-discount?</Text>
            </View>
            <TouchableOpacity
              style={[styles.alertBtn, { backgroundColor: colors.amber }]}
              onPress={() => showToast("Auto-discount activated for lassi!")}
              activeOpacity={0.8}
            >
              <Text style={[styles.alertBtnText, { color: "#fff" }]}>Discount</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={{ height: Platform.OS === "web" ? 100 : 80 }} />
      </ScrollView>
      <Toast message={message} visible={visible} />
    </View>
  );
}

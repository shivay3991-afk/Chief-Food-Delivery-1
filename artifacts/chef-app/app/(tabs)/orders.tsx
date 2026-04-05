import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useApp, Order } from "@/context/AppContext";
import { Toast } from "@/components/Toast";
import { useToast } from "@/hooks/useToast";
import { Chip } from "@/components/Chip";

type Tab = "new" | "cooking" | "ready" | "done";

function OrderTicket({
  order,
  onAccept,
  onDecline,
  onReady,
  onDispatch,
}: {
  order: Order;
  onAccept?: () => void;
  onDecline?: () => void;
  onReady?: () => void;
  onDispatch?: () => void;
}) {
  const colors = useColors();
  const isUrgent = order.urgentMinutes != null && order.urgentMinutes < 6;

  const styles = StyleSheet.create({
    ticket: {
      marginHorizontal: 18,
      marginVertical: 7,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderRadius: 14,
      overflow: "hidden",
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 16,
      paddingVertical: 13,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    ticketId: {
      fontSize: 11,
      color: colors.text2,
      fontFamily: "Inter_400Regular",
    },
    ticketTime: {
      fontSize: 12,
      fontWeight: "500",
      fontFamily: "Inter_500Medium",
    },
    customer: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      gap: 8,
    },
    avatar: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: colors.bg3,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    avatarText: {
      fontSize: 11,
      fontWeight: "700",
      color: colors.text2,
      fontFamily: "Inter_700Bold",
    },
    customerName: {
      fontSize: 12.5,
      fontWeight: "500",
      color: colors.text2,
      fontFamily: "Inter_500Medium",
    },
    dist: {
      fontSize: 11,
      color: colors.text3,
      fontFamily: "Inter_400Regular",
      marginLeft: "auto" as any,
    },
    items: { paddingHorizontal: 16, paddingVertical: 10 },
    item: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 7,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    itemLeft: { flexDirection: "row", alignItems: "center", flex: 1, gap: 10 },
    qtyBox: {
      width: 22,
      height: 22,
      borderRadius: 5,
      backgroundColor: colors.bg3,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    qtyText: {
      fontSize: 11,
      fontWeight: "500",
      color: colors.amberLight,
      fontFamily: "Inter_500Medium",
    },
    itemName: {
      fontSize: 13,
      color: colors.text,
      fontFamily: "Inter_400Regular",
      flex: 1,
    },
    noteTag: {
      fontSize: 11,
      color: colors.text3,
      backgroundColor: colors.bg3,
      borderRadius: 4,
      paddingHorizontal: 7,
      paddingVertical: 2,
      fontFamily: "Inter_400Regular",
    },
    itemPrice: {
      fontSize: 12.5,
      fontWeight: "500",
      color: colors.text2,
      fontFamily: "Inter_500Medium",
    },
    totalRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 16,
      paddingVertical: 8,
      paddingBottom: 12,
    },
    totalLbl: { fontSize: 12, color: colors.text2, fontFamily: "Inter_400Regular" },
    totalVal: {
      fontSize: 15,
      fontWeight: "500",
      color: colors.white,
      fontFamily: "Inter_500Medium",
    },
    footer: {
      flexDirection: "row",
      gap: 8,
      padding: 12,
      paddingHorizontal: 16,
      backgroundColor: colors.bg2,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    btn: {
      flex: 1,
      height: 36,
      borderRadius: 7,
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "row",
      gap: 6,
    },
    btnText: {
      fontSize: 12,
      fontWeight: "600",
      fontFamily: "Inter_600SemiBold",
    },
  });

  const ticketBorderColor = isUrgent
    ? "rgba(224,82,82,0.5)"
    : order.status === "new"
    ? "rgba(212,135,58,0.5)"
    : order.status === "cooking"
    ? "rgba(29,158,117,0.4)"
    : order.status === "ready"
    ? "rgba(139,124,246,0.4)"
    : colors.border;

  return (
    <View style={[styles.ticket, { borderColor: ticketBorderColor }]}>
      <View style={styles.header}>
        <Text style={styles.ticketId}>#{order.orderNumber} · Biryani Palace</Text>
        <Text
          style={[
            styles.ticketTime,
            isUrgent
              ? { color: colors.red }
              : order.status === "new"
              ? { color: colors.amberLight }
              : order.status === "ready"
              ? { color: colors.purple }
              : { color: colors.text2 },
          ]}
        >
          {isUrgent
            ? `${order.urgentMinutes}:12 left`
            : order.status === "new"
            ? "New order"
            : order.status === "cooking"
            ? "12:30 left"
            : order.status === "ready"
            ? "Ready!"
            : "Completed"}
        </Text>
      </View>
      <View style={styles.customer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{order.customerInitials}</Text>
        </View>
        <Text style={styles.customerName}>{order.customerName}</Text>
        <Text style={styles.dist}>{order.distanceKm} km</Text>
        {isUrgent && <Chip label="Urgent" variant="red" small />}
        {order.status === "cooking" && <Chip label="Cooking" variant="teal" small />}
        {order.status === "ready" && <Chip label="Ready!" variant="purple" small />}
      </View>
      <View style={styles.items}>
        {order.items.map((item, i) => (
          <View
            key={i}
            style={[styles.item, i === order.items.length - 1 && { borderBottomWidth: 0 }]}
          >
            <View style={styles.itemLeft}>
              <View style={styles.qtyBox}>
                <Text style={styles.qtyText}>{item.qty}</Text>
              </View>
              <Text style={styles.itemName} numberOfLines={1}>
                {item.name}
              </Text>
              {item.note && <Text style={styles.noteTag}>{item.note}</Text>}
            </View>
            <Text style={styles.itemPrice}>₹{item.price}</Text>
          </View>
        ))}
      </View>
      <View style={styles.totalRow}>
        <Text style={styles.totalLbl}>Order total</Text>
        <Text style={styles.totalVal}>₹{order.total}</Text>
      </View>
      <View style={styles.footer}>
        {order.status === "new" && (
          <>
            <TouchableOpacity
              style={[styles.btn, { backgroundColor: colors.amber }]}
              onPress={onAccept}
              activeOpacity={0.8}
            >
              <Feather name="check" size={13} color="#fff" />
              <Text style={[styles.btnText, { color: "#fff" }]}>Accept</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.btn,
                {
                  backgroundColor: colors.redBg,
                  borderWidth: 1,
                  borderColor: "rgba(224,82,82,0.3)",
                },
              ]}
              onPress={onDecline}
              activeOpacity={0.8}
            >
              <Text style={[styles.btnText, { color: "#F08080" }]}>Decline</Text>
            </TouchableOpacity>
          </>
        )}
        {order.status === "cooking" && (
          <>
            <TouchableOpacity
              style={[styles.btn, { backgroundColor: colors.teal }]}
              onPress={onReady}
              activeOpacity={0.8}
            >
              <Feather name="check" size={13} color="#fff" />
              <Text style={[styles.btnText, { color: "#fff" }]}>Mark ready</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.btn,
                { backgroundColor: colors.bg3, borderWidth: 1, borderColor: colors.border2 },
              ]}
              activeOpacity={0.8}
            >
              <Text style={[styles.btnText, { color: colors.text }]}>+5 min</Text>
            </TouchableOpacity>
          </>
        )}
        {order.status === "ready" && (
          <TouchableOpacity
            style={[
              styles.btn,
              {
                backgroundColor: colors.purpleBg,
                borderWidth: 1,
                borderColor: "rgba(139,124,246,0.3)",
              },
            ]}
            onPress={onDispatch}
            activeOpacity={0.8}
          >
            <Feather name="truck" size={13} color="#B4AAFB" />
            <Text style={[styles.btnText, { color: "#B4AAFB" }]}>Dispatch</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

export default function OrdersScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { orders, updateOrderStatus } = useApp();
  const { message, visible, showToast } = useToast();
  const [activeTab, setActiveTab] = useState<Tab>("new");

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const newOrders = orders.filter((o) => o.status === "new");
  const cookingOrders = orders.filter((o) => o.status === "cooking");
  const readyOrders = orders.filter((o) => o.status === "ready");
  const doneOrders = orders.filter((o) => o.status === "done" || o.status === "declined");

  const tabData: Record<Tab, Order[]> = {
    new: newOrders,
    cooking: cookingOrders,
    ready: readyOrders,
    done: doneOrders,
  };

  const tabLabels: Record<Tab, string> = {
    new: `New (${newOrders.length})`,
    cooking: `Cooking (${cookingOrders.length})`,
    ready: `Ready (${readyOrders.length})`,
    done: "Done",
  };

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    header: {
      backgroundColor: colors.bg2,
      paddingTop: topPad,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    headerTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.white,
      fontFamily: "Inter_600SemiBold",
      paddingHorizontal: 18,
      paddingVertical: 14,
    },
    tabs: {
      flexDirection: "row",
      paddingHorizontal: 18,
    },
    tab: {
      flex: 1,
      paddingVertical: 14,
      alignItems: "center",
      borderBottomWidth: 2,
      borderBottomColor: "transparent",
    },
    tabText: {
      fontSize: 12.5,
      fontWeight: "600",
      color: colors.text2,
      fontFamily: "Inter_600SemiBold",
    },
    scroll: { flex: 1 },
    emptyBox: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 60,
      paddingHorizontal: 40,
    },
    emptyText: {
      fontSize: 13,
      color: colors.text2,
      fontFamily: "Inter_400Regular",
      textAlign: "center",
    },
  });

  const currentOrders = tabData[activeTab];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Live orders</Text>
        <View style={styles.tabs}>
          {(["new", "cooking", "ready", "done"] as Tab[]).map((tab) => (
            <Pressable
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && { borderBottomColor: colors.amber },
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && { color: colors.amber },
                ]}
              >
                {tabLabels[tab]}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {currentOrders.length === 0 ? (
          <View style={styles.emptyBox}>
            <Feather name="clipboard" size={32} color={colors.text3} />
            <Text style={[styles.emptyText, { marginTop: 12 }]}>
              {activeTab === "done"
                ? "Completed orders appear in History"
                : `No ${activeTab} orders right now`}
            </Text>
          </View>
        ) : (
          currentOrders.map((order) => (
            <OrderTicket
              key={order.id}
              order={order}
              onAccept={() => {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                updateOrderStatus(order.id, "cooking");
                showToast(`Order #${order.orderNumber} accepted — start cooking!`);
              }}
              onDecline={() => {
                updateOrderStatus(order.id, "declined");
                showToast(`Order #${order.orderNumber} declined`);
              }}
              onReady={() => {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                updateOrderStatus(order.id, "ready");
                showToast(`Order #${order.orderNumber} marked ready!`);
              }}
              onDispatch={() => {
                updateOrderStatus(order.id, "done");
                showToast(`Order #${order.orderNumber} dispatched!`);
              }}
            />
          ))
        )}
        <View style={{ height: Platform.OS === "web" ? 100 : 80 }} />
      </ScrollView>
      <Toast message={message} visible={visible} />
    </View>
  );
}

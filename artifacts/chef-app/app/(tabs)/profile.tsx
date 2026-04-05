import React, { useState } from "react";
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
import { Toast } from "@/components/Toast";
import { useToast } from "@/hooks/useToast";
import { Chip } from "@/components/Chip";
import { useRouter } from "expo-router";

const KITCHEN_STATS = [
  { label: "Avg prep time", value: "18m", delta: "↓ 2m faster this week", deltaColor: "teal" },
  { label: "Order acceptance", value: "96%", delta: "↑ 3% vs last week", deltaColor: "teal" },
  { label: "Repeat customers", value: "68%", delta: "Platform avg 42%", deltaColor: "muted" },
  { label: "Dishes on menu", value: "10", delta: "2 ghost · 2 paused", deltaColor: "muted" },
];

const PROFILE_STATS = [
  { label: "Orders", value: "1.2k" },
  { label: "Rating", value: "4.8★" },
  { label: "Earned", value: "₹3.4L" },
  { label: "Tokens", value: "820" },
];

function MenuItem({
  icon,
  iconBg,
  iconColor,
  title,
  sub,
  onPress,
  dangerous,
}: {
  icon: string;
  iconBg: string;
  iconColor: string;
  title: string;
  sub?: string;
  onPress: () => void;
  dangerous?: boolean;
}) {
  const colors = useColors();
  const styles = StyleSheet.create({
    item: {
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      paddingHorizontal: 18,
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      backgroundColor: colors.card,
    },
    iconBox: {
      width: 38,
      height: 38,
      borderRadius: 9,
      alignItems: "center",
      justifyContent: "center",
    },
    text: { flex: 1 },
    title: {
      fontSize: 14,
      fontWeight: "500",
      fontFamily: "Inter_500Medium",
      marginBottom: 1,
    },
    sub: { fontSize: 12, color: colors.text2, fontFamily: "Inter_400Regular" },
    arrow: {
      width: 6,
      height: 6,
      borderRightWidth: 1.5,
      borderTopWidth: 1.5,
      borderColor: colors.text3,
      transform: [{ rotate: "45deg" }],
    },
  });

  return (
    <Pressable style={styles.item} onPress={onPress}>
      <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
        <Feather name={icon as any} size={17} color={iconColor} />
      </View>
      <View style={styles.text}>
        <Text style={[styles.title, { color: dangerous ? colors.red : colors.white }]}>{title}</Text>
        {sub && <Text style={styles.sub}>{sub}</Text>}
      </View>
      {!dangerous && <View style={styles.arrow} />}
    </Pressable>
  );
}

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { showToast, message, visible } = useToast();
  const router = useRouter();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const [lunchEnabled, setLunchEnabled] = useState(true);
  const [dinnerEnabled, setDinnerEnabled] = useState(true);
  const [brunchEnabled, setBrunchEnabled] = useState(false);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    profileHero: {
      backgroundColor: colors.bg2,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      paddingTop: topPad,
      padding: 24,
      paddingBottom: 20,
    },
    phTop: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 16,
      marginBottom: 12,
    },
    avatar: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: colors.amber,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 3,
      borderColor: "rgba(212,135,58,0.3)",
    },
    avatarText: {
      fontSize: 26,
      fontWeight: "700",
      color: "#fff",
      fontFamily: "Inter_700Bold",
    },
    phInfo: { flex: 1, paddingTop: 4 },
    name: {
      fontSize: 20,
      fontWeight: "700",
      color: colors.white,
      fontFamily: "Inter_700Bold",
      marginBottom: 3,
    },
    handle: { fontSize: 12, color: colors.text2, marginBottom: 10, fontFamily: "Inter_400Regular" },
    chips: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
    editBtn: {
      height: 34,
      paddingHorizontal: 14,
      borderRadius: 20,
      backgroundColor: colors.bg3,
      borderWidth: 1,
      borderColor: colors.border2,
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    editBtnText: {
      fontSize: 12,
      fontWeight: "500",
      color: colors.text2,
      fontFamily: "Inter_500Medium",
    },
    bio: {
      fontSize: 13,
      color: colors.text2,
      lineHeight: 20.8,
      fontFamily: "Inter_400Regular",
    },
    statsGrid: {
      flexDirection: "row",
      borderTopWidth: 1,
      borderBottomWidth: 1,
      borderColor: colors.border,
    },
    stat: {
      flex: 1,
      padding: 16,
      alignItems: "center",
      borderRightWidth: 1,
      borderRightColor: colors.border,
      backgroundColor: colors.bg,
    },
    statVal: {
      fontSize: 17,
      fontWeight: "500",
      color: colors.white,
      fontFamily: "Inter_500Medium",
      marginBottom: 4,
    },
    statLbl: { fontSize: 10, color: colors.text2, fontFamily: "Inter_400Regular" },
    coopCard: {
      margin: 16,
      backgroundColor: colors.bg3,
      borderWidth: 1,
      borderColor: "rgba(212,135,58,0.2)",
      borderRadius: 14,
      padding: 18,
    },
    coopTitle: {
      fontSize: 15,
      fontWeight: "600",
      color: colors.white,
      fontFamily: "Inter_600SemiBold",
      marginBottom: 3,
    },
    coopSub: { fontSize: 12, color: colors.text2, marginBottom: 14, fontFamily: "Inter_400Regular" },
    coopBarTrack: {
      height: 7,
      backgroundColor: colors.bg4,
      borderRadius: 4,
      marginBottom: 10,
      overflow: "hidden",
    },
    coopBarFill: {
      height: "100%",
      backgroundColor: colors.amber,
      borderRadius: 4,
    },
    coopMeta: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    coopTokens: {
      fontSize: 12,
      color: colors.text2,
      fontFamily: "Inter_400Regular",
    },
    kitchenSection: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 10 },
    kitchenLabel: {
      fontSize: 11,
      fontWeight: "600",
      letterSpacing: 1,
      textTransform: "uppercase",
      color: colors.text2,
      marginBottom: 12,
      fontFamily: "Inter_600SemiBold",
    },
    kitchenGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 10,
    },
    ksCard: {
      width: "47.5%",
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 9,
      padding: 14,
      gap: 3,
    },
    ksLabel: { fontSize: 11, color: colors.text2, fontFamily: "Inter_400Regular" },
    ksVal: {
      fontSize: 18,
      fontWeight: "500",
      color: colors.white,
      fontFamily: "Inter_500Medium",
    },
    ksTag: { fontSize: 10, fontWeight: "600", fontFamily: "Inter_600SemiBold" },
    hoursSection: {
      backgroundColor: colors.card,
      marginTop: 8,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    hoursHeader: {
      paddingHorizontal: 18,
      paddingTop: 14,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    hoursTitle: {
      fontSize: 10,
      fontWeight: "700",
      letterSpacing: 1,
      textTransform: "uppercase",
      color: colors.text2,
      fontFamily: "Inter_700Bold",
    },
    hoursRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 18,
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    hoursRowTitle: {
      fontSize: 14,
      fontWeight: "500",
      color: colors.white,
      fontFamily: "Inter_500Medium",
      marginBottom: 1,
    },
    hoursRowSub: { fontSize: 12, color: colors.text2, fontFamily: "Inter_400Regular" },
    menuGroup: {
      backgroundColor: colors.card,
      marginTop: 8,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile hero */}
        <View style={styles.profileHero}>
          <View style={styles.phTop}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>PM</Text>
            </View>
            <View style={styles.phInfo}>
              <Text style={styles.name}>Priya Menon</Text>
              <Text style={styles.handle}>@priyaskitchen · Indiranagar, BLR</Text>
              <View style={styles.chips}>
                <Chip label="Co-op member" variant="teal" small />
                <Chip label="Top chef" variant="amber" small />
              </View>
            </View>
            <Pressable style={styles.editBtn} onPress={() => showToast("Edit profile opened")}>
              <Feather name="edit-2" size={13} color={colors.text2} />
              <Text style={styles.editBtnText}>Edit</Text>
            </Pressable>
          </View>
          <Text style={styles.bio}>
            Speciality in Hyderabadi dum biryani & Mughlai cuisine. 8 years experience. Co-op founding member.
          </Text>
        </View>

        {/* Stats */}
        <View style={styles.statsGrid}>
          {PROFILE_STATS.map((s, i) => (
            <View
              key={s.label}
              style={[styles.stat, i === PROFILE_STATS.length - 1 && { borderRightWidth: 0 }]}
            >
              <Text style={styles.statVal}>{s.value}</Text>
              <Text style={styles.statLbl}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Co-op card */}
        <View style={styles.coopCard}>
          <Text style={styles.coopTitle}>Co-op equity progress</Text>
          <Text style={styles.coopSub}>820 tokens earned · Member since Jan 2024</Text>
          <View style={styles.coopBarTrack}>
            <View style={[styles.coopBarFill, { width: "82%" }]} />
          </View>
          <View style={styles.coopMeta}>
            <Text style={styles.coopTokens}>
              <Text style={{ color: colors.amberLight }}>820</Text>
              {" "}/ 1000 tokens — next dividend tier
            </Text>
            <Chip label="180 away" variant="teal" small />
          </View>
        </View>

        {/* Kitchen stats */}
        <View style={styles.kitchenSection}>
          <Text style={styles.kitchenLabel}>Kitchen performance</Text>
          <View style={styles.kitchenGrid}>
            {KITCHEN_STATS.map((s) => (
              <View key={s.label} style={styles.ksCard}>
                <Text style={styles.ksLabel}>{s.label}</Text>
                <Text style={styles.ksVal}>{s.value}</Text>
                <Text
                  style={[
                    styles.ksTag,
                    {
                      color:
                        s.deltaColor === "teal"
                          ? colors.tealLight
                          : colors.text2,
                    },
                  ]}
                >
                  {s.delta}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Menu links */}
        <View style={styles.menuGroup}>
          <MenuItem
            icon="layers"
            iconBg={colors.amberBg}
            iconColor={colors.amber}
            title="Manage menu"
            sub="10 dishes · 2 ghost"
            onPress={() => router.push("/(tabs)/menu")}
          />
          <MenuItem
            icon="dollar-sign"
            iconBg={colors.tealBg}
            iconColor={colors.teal}
            title="Earnings & payouts"
            sub="₹3.4L lifetime earned"
            onPress={() => router.push("/(tabs)/history")}
          />
          <MenuItem
            icon="calendar"
            iconBg={colors.purpleBg}
            iconColor={colors.purple}
            title="Meal subscriptions"
            sub="4 active tiffin plans"
            onPress={() => showToast("Subscription plan opened")}
          />
        </View>

        {/* Kitchen hours */}
        <View style={[styles.hoursSection, { marginTop: 8 }]}>
          <View style={styles.hoursHeader}>
            <Text style={styles.hoursTitle}>Kitchen hours</Text>
          </View>
          {[
            { label: "Lunch service", sub: "11:00 AM – 3:00 PM", value: lunchEnabled, setter: setLunchEnabled },
            { label: "Dinner service", sub: "6:00 PM – 10:00 PM", value: dinnerEnabled, setter: setDinnerEnabled },
            { label: "Weekend brunch", sub: "9:00 AM – 12:00 PM", value: brunchEnabled, setter: setBrunchEnabled },
          ].map((h, i) => (
            <View
              key={h.label}
              style={[styles.hoursRow, i === 2 && { borderBottomWidth: 0 }]}
            >
              <View>
                <Text style={styles.hoursRowTitle}>{h.label}</Text>
                <Text style={styles.hoursRowSub}>{h.sub}</Text>
              </View>
              <Switch
                value={h.value}
                onValueChange={(v) => h.setter(v)}
                trackColor={{ false: colors.bg4, true: colors.teal }}
                thumbColor="#fff"
              />
            </View>
          ))}
        </View>

        {/* Support / Logout */}
        <View style={[styles.menuGroup, { marginTop: 8, marginBottom: 8 }]}>
          <MenuItem
            icon="message-square"
            iconBg={colors.bg3}
            iconColor={colors.text}
            title="Help & support"
            sub="Chat with CoRide team"
            onPress={() => showToast("Help & support opened")}
          />
          <MenuItem
            icon="log-out"
            iconBg={colors.redBg}
            iconColor={colors.red}
            title="Sign out"
            onPress={() => showToast("Signing out...")}
            dangerous
          />
        </View>
        <View style={{ height: Platform.OS === "web" ? 100 : 80 }} />
      </ScrollView>
      <Toast message={message} visible={visible} />
    </View>
  );
}

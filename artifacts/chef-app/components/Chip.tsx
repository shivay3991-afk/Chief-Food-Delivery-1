import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";

type ChipVariant = "amber" | "teal" | "coral" | "purple" | "red" | "gray";

interface ChipProps {
  label: string;
  variant?: ChipVariant;
  small?: boolean;
}

export function Chip({ label, variant = "gray", small = false }: ChipProps) {
  const colors = useColors();

  const variantStyles: Record<ChipVariant, { bg: string; border: string; text: string }> = {
    amber: { bg: colors.amberBg, border: "rgba(212,135,58,0.25)", text: colors.amberLight },
    teal: { bg: colors.tealBg, border: "rgba(29,158,117,0.25)", text: colors.tealLight },
    coral: { bg: colors.coralBg, border: "rgba(216,90,48,0.25)", text: "#F0806A" },
    purple: { bg: colors.purpleBg, border: "rgba(139,124,246,0.25)", text: "#B4AAFB" },
    red: { bg: colors.redBg, border: "rgba(224,82,82,0.25)", text: "#F08080" },
    gray: { bg: colors.bg4, border: colors.border, text: colors.text2 },
  };

  const v = variantStyles[variant];
  const styles = StyleSheet.create({
    chip: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: small ? 7 : 10,
      paddingVertical: small ? 2 : 4,
      borderRadius: 20,
      backgroundColor: v.bg,
      borderWidth: 1,
      borderColor: v.border,
    },
    label: {
      fontSize: small ? 9.5 : 10.5,
      fontWeight: "600",
      color: v.text,
      fontFamily: "Inter_600SemiBold",
    },
  });

  return (
    <View style={styles.chip}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

import React, { useState } from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  Platform,
} from "react-native";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline";
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const isPrimary = variant === "primary";
  const isSecondary = variant === "secondary";
  const isOutline = variant === "outline";

  const PRIMARY_COLOR = "#6366F1";
  const PRIMARY_DARK = "#4F46E5";
  const SECONDARY_COLOR = "#F3F4F6";
  const SECONDARY_DARK = "#E5E7EB";
  const OUTLINE_BORDER = "#D1D5DB";

  let backgroundColor = "transparent";
  let textColor = PRIMARY_COLOR;
  let borderColor = "transparent";

  if (isPrimary) {
    backgroundColor = isPressed ? PRIMARY_DARK : PRIMARY_COLOR;
    textColor = "#FFFFFF";
  } else if (isSecondary) {
    backgroundColor = isPressed ? SECONDARY_DARK : SECONDARY_COLOR;
    textColor = "#1F2937";
  } else if (isOutline) {
    borderColor = OUTLINE_BORDER;
    backgroundColor = isPressed ? "#F9FAFB" : "transparent";
    textColor = "#374151";
  }

  const opacity = disabled ? 0.6 : 1;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor, borderColor, opacity },
        isPrimary && !disabled && styles.shadow,
        style,
      ]}
      onPress={onPress}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      disabled={disabled || loading}
      activeOpacity={0.9}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, { color: textColor }, textStyle]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    marginVertical: 10,
    flexDirection: "row",
  },
  text: {
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  shadow: Platform.select<ViewStyle>({
    ios: {
      shadowColor: "#6366F1",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 6,
    },
    android: {
      elevation: 6,
    },
    default: {},
  }),
});

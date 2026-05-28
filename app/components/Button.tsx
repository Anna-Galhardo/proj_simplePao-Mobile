import { Text, View } from "react-native";
import styles from "../css/style";

type buttonProps = {
  children: React.ReactNode;
  variant?: "primary" | "outline";
};

export default function Button({ children, variant = "primary" }: buttonProps) {
  const isOutline = variant === "outline";

  return (
    <View style={isOutline ? styles.btnOutline : styles.btn}>
      <Text style={isOutline ? styles.outlineText : styles.entrar}>
        {children}
      </Text>
    </View>
  );
}
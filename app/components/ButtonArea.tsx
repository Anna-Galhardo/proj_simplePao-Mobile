import { Href, Link } from "expo-router";
import { TouchableOpacity, View } from "react-native";
import styles from "../css/style";
import Button from "./Button";

type ButtonAreaProps = {
  text: string;
  href?: Href;
  variant?: "primary" | "outline";
};

export default function ButtonArea({
  text,
  href = "/",
  variant = "primary",
}: ButtonAreaProps) {
  return (
    <View>
      <Link href={href} asChild>
        <TouchableOpacity style={styles.botao}>
          <Button variant={variant}>{text}</Button>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
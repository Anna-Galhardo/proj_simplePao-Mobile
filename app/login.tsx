import { StatusBar } from "expo-status-bar";
import { View, ImageBackground } from "react-native";
import styles from "./css/style";
import FormField from "./components/FormField";
import HeaderImage from "./components/HeaderImage";
import ButtonArea from "./components/ButtonArea";
import BottomLinks from "./components/ButtonLinks";

export default function Login() {
  return (
    <ImageBackground
      source={require("../assets/image.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <HeaderImage />
        <View style={styles.form}>
          <FormField placeholder="Usuario" secure={false} />
          <FormField placeholder="Contraseña" secure={true} />
          <ButtonArea text="Iniciar sesión" href="/dashboard" />
          <BottomLinks
            links={[
              { text: "¿Olvidaste tu contraseña?", href: "esqueciSenha" },
            ]}
          />
          <ButtonArea text="Crear cuenta" href="/cadastro" variant="outline" />
          <BottomLinks
            links={[{ text: "¿Necesitas ayuda?", href: "/esqueciSenha" }]}
          />
        </View>

        <StatusBar style="auto" />
      </View>
    </ImageBackground>
  );
}
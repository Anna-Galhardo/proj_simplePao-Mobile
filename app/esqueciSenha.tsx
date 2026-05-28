import { StatusBar } from "expo-status-bar";
import { ImageBackground, View } from "react-native";
import ButtonArea from "./components/ButtonArea";
import BottomLinks from "./components/ButtonLinks";
import FormField from "./components/FormField";
import HeaderImage from "./components/HeaderImage";

import styles from "./css/style";

export default function EsqueciSenha() {
  return (
    <ImageBackground
      source={require("../assets/image.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <HeaderImage />

        <View style={styles.form}>
          <FormField placeholder="Ingrese su correo" secure={false} />

          <ButtonArea text="Enviar correo" />

          <BottomLinks
            links={[
              {
                text: "Volver al inicio de sesión",
                href: "../login",
              },
            ]}
          />
        </View>

        <StatusBar style="light" />
      </View>
    </ImageBackground>
  );
}
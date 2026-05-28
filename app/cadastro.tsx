import { StatusBar } from "expo-status-bar";
import { ImageBackground, View } from "react-native";

import styles from "./css/style";

import ButtonArea from "./components/ButtonArea";
import BottomLinks from "./components/ButtonLinks";
import FormField from "./components/FormField";
import HeaderImage from "./components/HeaderImage";

export default function Cadastro() {
  return (
    <ImageBackground
      source={require("../assets/pao1.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <HeaderImage />

        <View style={styles.form}>
          <FormField placeholder="Ingrese su nombre" secure={false} />

          <FormField placeholder="Ingrese su usuario" secure={false} />

          <FormField placeholder="Cree una contraseña" secure={true} />

          <ButtonArea text="Crear cuenta" href="/dashboard" />

          <BottomLinks
            links={[
              {
                text: "Volver al inicio de sesión",
                href: "/login",
              },
            ]}
          />
        </View>

        <StatusBar style="light" />
      </View>
    </ImageBackground>
  );
}
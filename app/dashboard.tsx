import { View, Text, TextInput, ScrollView, Image } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import styles from "../app/css/dashboardStyle";

import ProductCard from "../app/components/ProductCard";

export default function Dashboard() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.topBar}>
          <Ionicons name="menu" size={28} color="#315bc8" />

          <Image
            source={require("../assets/logoPao.png")}
            style={styles.logo}
          />

          <Ionicons name="cart-outline" size={28} color="#315bc8" />
        </View>

        <View style={styles.location}>
          <Ionicons name="location-sharp" size={18} color="#315bc8" />
          <Text style={styles.locationText}>Ubicación</Text>
        </View>

        <Text style={styles.hello}>Hola, Marilyn</Text>

        <Text style={styles.title}>Buenas migas</Text>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#999" />

          <TextInput placeholder="¿Qué estas buscando?" style={styles.input} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.products}
      >
        <ProductCard
          title="Pan de Banana"
          price="$20.000"
          description="Pan de masa madre con almendras"
          image={require("../assets/pao1.png")}
          imageId="pao1"
        />

        <ProductCard
          title="Pan de Frutos Secos"
          price="$18.000"
          description="Pan de masa madre con almendras"
          image={require("../assets/pao2.png")}
          imageId="pao2"
        />

        <ProductCard
          title="Pan Integral"
          price="$20.000"
          description="Pan de masa madre con almendras"
          image={require("../assets/pao3.png")}
          imageId="pao3"
        />

        <ProductCard
          title="Focaccia"
          price="$18.000"
          description="Pan de masa madre con almendras"
          image={require("../assets/pao4.png")}
          imageId="pao4"
        />
      </ScrollView>
    </View>
  );
}
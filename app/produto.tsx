import { View, Text, Image, TouchableOpacity } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { useLocalSearchParams } from "expo-router";

import { useState } from "react";

import styles from "./css/productStyle";

export default function Produto() {
  const { title, price, description, imageId } = useLocalSearchParams();

  const [quantidade, setQuantidade] = useState(1);

  function aumentar() {
    setQuantidade(quantidade + 1);
  }

  function diminuir() {
    if (quantidade > 1) {
      setQuantidade(quantidade - 1);
    }
  }

  const imagens: any = {
    pao1: require("../assets/pao1.png"),
    pao2: require("../assets/pao2.png"),
    pao3: require("../assets/pao3.png"),
    pao4: require("../assets/pao4.png"),
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.topBar}>
          <Ionicons name="menu" size={28} color="white" />

          <Text style={styles.logo}>SIMPLE</Text>

          <Ionicons name="cart-outline" size={28} color="white" />
        </View>

        <View style={styles.searchBar}>
          <Text style={styles.searchText}>Buscar</Text>

          <View style={styles.searchIcon}>
            <Ionicons name="search" size={20} color="white" />
          </View>
        </View>

        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.content}>
        <Image source={imagens[imageId as string]} style={styles.image} />

        <Text style={styles.description}>{description}</Text>

        <Text style={styles.description}>
          Es libre de sodio, contiene una buena fuente de proteína vegetal y es
          libre de azúcar añadida.
        </Text>

        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyText}>COMPRAR</Text>
        </TouchableOpacity>

        <View style={styles.counter}>
          <TouchableOpacity onPress={diminuir}>
            <Text style={styles.counterText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.counterNumber}>{quantidade}</Text>

          <TouchableOpacity onPress={aumentar}>
            <Text style={styles.counterText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.navbar}>
        <Ionicons name="home" size={26} color="#666" />
        <Ionicons name="restaurant" size={26} color="#666" />
        <Ionicons name="receipt" size={26} color="#666" />
        <Ionicons name="person" size={26} color="#666" />
      </View>
    </View>
  );
}
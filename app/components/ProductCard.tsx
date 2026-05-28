import {
  View,
  Text,
  Image,
  ImageSourcePropType,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import styles from "../css/dashboardStyle";

import { router } from "expo-router";

type ProductProps = {
  title: string;
  price: string;
  description: string;
  image: ImageSourcePropType;
  imageId: string;
};

export default function ProductCard({
  title,
  price,
  description,
  image,
  imageId,
}: ProductProps) {
  return (
    
      <View style={styles.card}>
        <Image source={image} style={styles.cardImage} />

        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{title}</Text>

          <Text style={styles.cardDescription}>{description}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.cardPrice}>{price}</Text>

            <Ionicons name="heart-outline" size={22} color="#f3a6a6" />
          </View>
        </View>
      </View>
  );
}
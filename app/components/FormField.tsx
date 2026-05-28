import { StyleSheet, Text, View, TextInput, Image } from "react-native";
import styles from "../css/style";

type propsFormField = {
  placeholder: string;
  secure: boolean;
};

export default function FormField(props: propsFormField) {
  return (
    <View>
      <TextInput
        placeholder={props.placeholder}
        style={styles.input}
        secureTextEntry={props.secure}
      />
    </View>
  );
}
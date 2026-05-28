import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
  },

  form: {
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },

  img: {
    width: 180,
    height: 80,
    resizeMode: "contain",
    marginBottom: 35,
  },

  input: {
    width: 300,
    height: 55,

    backgroundColor: "#f5f5f5",

    borderRadius: 30,

    paddingHorizontal: 20,

    marginBottom: 18,

    fontSize: 16,

    elevation: 4,

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  btn: {
    width: 300,
    height: 55,

    backgroundColor: "#315bc8",

    borderRadius: 18,

    alignItems: "center",
    justifyContent: "center",

    marginTop: 12,

    elevation: 5,

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  entrar: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  contBaixo: {
    marginTop: 12,
    marginBottom: 10,
    alignItems: "center",
  },

  baixo: {
    alignItems: "center",
  },

  direita: {
    color: "#315bc8",
    fontWeight: "bold",
    fontSize: 14,
  },

  botao: {
    marginTop: 5,
  },

  btnOutline: {
    width: 300,
    height: 55,

    backgroundColor: "rgb(255, 255, 255)",

    borderWidth: 2,
    borderColor: "#315bc8",

    borderRadius: 18,

    alignItems: "center",
    justifyContent: "center",

    marginTop: 15,
  },

  outlineText: {
    color: "#315bc8",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default styles;
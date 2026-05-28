import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#315bc8",
  },

  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
  },

  searchBar: {
    marginTop: 25,

    backgroundColor: "white",

    height: 50,

    borderRadius: 30,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    paddingLeft: 20,
  },

  searchText: {
    color: "#aaa",
    fontSize: 16,
  },

  searchIcon: {
    width: 50,
    height: 50,

    backgroundColor: "#234cb8",

    borderRadius: 25,

    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",

    textAlign: "center",

    marginTop: 30,
  },

  content: {
    flex: 1,

    backgroundColor: "#f5e8d9",

    marginTop: 40,

    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,

    alignItems: "center",

    paddingHorizontal: 30,
  },

  image: {
    width: 50,
    height: 50,
    resizeMode: "contain",
    marginTop: -60,
  },
  description: {
    fontSize: 18,
    color: "#666",

    textAlign: "justify",

    lineHeight: 28,

    marginBottom: 15,
  },

  buyButton: {
    width: 240,
    height: 60,

    backgroundColor: "#315bc8",

    borderRadius: 30,

    justifyContent: "center",
    alignItems: "center",

    marginTop: 20,
  },

  buyText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
  },

  counter: {
    flexDirection: "row",

    alignItems: "center",
    justifyContent: "space-between",

    width: 120,

    backgroundColor: "#eaa198",

    borderRadius: 20,

    paddingHorizontal: 15,

    marginTop: 20,
  },

  counterText: {
    fontSize: 28,
    fontWeight: "bold",
  },

  counterNumber: {
    fontSize: 22,
    fontWeight: "bold",
  },

  navbar: {
    height: 85,

    backgroundColor: "white",

    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,

    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
});

export default styles;
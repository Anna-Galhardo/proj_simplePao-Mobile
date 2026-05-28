import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  header: {
    backgroundColor: "white",

    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,

    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    marginBottom: 20,
  },

  logo: {
    width: 120,
    height: 45,
    resizeMode: "contain",
  },

  location: {
    backgroundColor: "#e8e8e8",

    height: 40,

    borderRadius: 30,

    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",

    marginBottom: 20,
  },

  locationText: {
    marginLeft: 5,
    color: "#666",
    fontWeight: "600",
  },

  hello: {
    color: "#777",
    fontSize: 18,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#555",

    marginBottom: 20,
  },

  searchBar: {
    backgroundColor: "#ededed",

    height: 50,

    borderRadius: 30,

    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 15,
  },

  input: {
    flex: 1,
    marginLeft: 10,
  },

  products: {
    padding: 20,
    gap: 18,
  },

  card: {
    backgroundColor: "#f5e8d9",

    borderRadius: 28,

    height: 150,

    justifyContent: "center",

    paddingLeft: 115,
    paddingRight: 18,

    elevation: 5,

    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    overflow: "visible",

    position: "relative",
  },

  cardImage: {
    width: 170,
    height: 170,

    resizeMode: "contain",

    position: "absolute",

    left: -25,
    top: -10,
  },

  cardContent: {
    justifyContent: "center",
  },

  cardTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#315bc8",

    lineHeight: 30,
  },

  cardDescription: {
    color: "#7b7b7b",

    marginTop: 5,

    fontSize: 12,

    lineHeight: 16,
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    marginTop: 10,
  },

  cardPrice: {
    fontSize: 28,
    fontWeight: "bold",

    color: "#315bc8",
  },
});

export default styles;
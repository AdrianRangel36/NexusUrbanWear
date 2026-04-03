import { StyleSheet } from "react-native";

const globalstyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFEDE1",
  },
  shopName: {
    fontSize: 22,
    fontWeight: "700",
    alignSelf: "center",
    marginTop: 10,
  },
  highlight: {
    fontSize: 26,
    fontWeight: "700",
    alignSelf: "stretch",
    textAlign: "center",
    paddingTop: 10,
    marginTop: 10,
    backgroundColor: "#8e9762",
    color: "white",
  },
  logo: {
    width: 200,
    height: 200,
    alignSelf: "center",
    marginTop: 20,
    resizeMode: "contain",
  },
  banner: {
    width: "90%",
    height: 180,
    alignSelf: "center",
    borderRadius: 20,
    marginTop: 20,
  },
  productsPreview: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#8e9762",

    padding: 10,
  },
  btnnavigation: {
    alignSelf: "center",
    backgroundColor: "#8e9762",
    width: 190,
    borderRadius: 15,
    padding: 5,
    marginTop: 20,
    marginBottom: 50,
  },
  btn_nav_text: {
    color: "#fff",
    textAlign: "center",
    fontSize: 30,
  },
  screenTitle: { fontSize: 30, textAlign: "center", margin: 20 },
  productFlatList: { alignSelf: "center"},
});

export default globalstyles;

import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function ProductCard({
  id,
  name,
  price,
  description,
  imagelink,
  screen,
  navigation,
}) {
  const styles = screen == "home" ? stylesHome : stylesList;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("ProductDetail", {
          id: id,
          name: name,
          price: price,
          imagelink: imagelink,
          description: description,
        })
      }
    >
      <Image source={imagelink} style={styles.image} />

      <View style={styles.infoContainer}>
        <Text style={styles.productName}>{name}</Text>
        <Text style={styles.productPrice}>${price}</Text>
      </View>
    </TouchableOpacity>
  );
}

const stylesHome = StyleSheet.create({
  card: {
    width: 170,
    height: 240,
    backgroundColor: "#fff",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 20, height: 20 },
    marginBottom: 20,
  },
  image: { width: 150, height: 150, borderRadius: 10 },
  infoContainer: { marginTop: 10, alignItems: "center" },
  productName: { fontSize: 20 },
  productPrice: { fontSize: 20 },
});

const stylesList = StyleSheet.create({
  card: {
    width: 250,
    height: 320,
    backgroundColor: "#fff",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 20, height: 20 },
    marginBottom: 20,
    borderColor: "#8e9762",
    borderWidth: 5,
    padding: 10,
  },
  image: { width: 210, height: 210, borderRadius: 10, margin: 10 },
  infoContainer: { marginTop: 10, marginBottom: 10, alignItems: "center" },
  productName: { fontSize: 24 },
  productPrice: { fontSize: 24 },
});

import {
  View,
  StyleSheet,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";

export default function ProductDetail({ route, navigation, cart, setCart }) {
  const { id, name, price, imagelink, description } = route.params;

  const handleCartAdd = () => {
    const existingProduct = cart.find((item) => item.id === id);

    if (existingProduct) {
      const updatedCart = cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      const newProduct = { id, name, price, imagelink, quantity: 1 };
      setCart([...cart, newProduct]);
    }
    
    alert('Producto añadido al carrito');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Image source={imagelink} style={styles.image} />
        <View style={styles.infoConainter}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.price}>${price}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleCartAdd}>
        <Text style={styles.buttonText}>Agregar al carrito</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFEDE1",
  },
  content: {
    alignItems: "center",
    paddingTop: 40,
  },
  image: {
    width: 300,
    height: 300,
    borderRadius: 10,
    borderWidth: 4,
    borderColor: "#8e9762",
  },
  infoConainter: {
    backgroundColor: "#fff",
    marginTop: 20,
    width: 300,
    borderRadius: 10,
    padding: 20,
  },
  name: { fontSize: 30, margin: 2 },
  price: { fontSize: 25, margin: 2 },
  description: { fontSize: 20, margin: 2 },
  button: {
    backgroundColor: "#8e9762",
    padding: 10,
    borderRadius: 10,
    marginTop: 20,
    alignSelf: "center",
    width: 200,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
});
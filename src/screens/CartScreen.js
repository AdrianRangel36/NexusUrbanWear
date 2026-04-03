import {
  View,
  StyleSheet,
  Button,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
export default function Cart({ cart, setCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const getQuantity = (id) => {
    const item = cart.find((item) => {
      if (item.id === id) {
        return item;
      }
    });
    return item.quantity;
  };

  const handleCartDelete = (id) => {
    const existingProduct = cart.find((item) => item.id === id);
    if (existingProduct) {
      const updatedCart = cart.filter((item) => item.id !== id);
      setCart(updatedCart);
    }
  };

  const handleQuantityDelete = (id) => {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        if (item.quantity == 1) {
          return item;
        }
        return { ...item, quantity: item.quantity - 1 };
      } else {
        return item;
      }
    });
    setCart(updatedCart);
  };

  const handleQuantityAdd = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
    );
    setCart(updatedCart);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi Carrito</Text>

      <FlatList
        data={cart}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.imagelink} style={styles.image} />

            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.quantity}>Cantidad: {item.quantity}</Text>
              <Text style={styles.price}>${item.price}</Text>
            </View>
            <View style={styles.productOpt}>
              <TouchableOpacity
                style={styles.eliminarBtn}
                onPress={() => handleCartDelete(item.id)}
              >
                <Ionicons name="trash" size={50} color={"#f23636"} />
                <Text style={styles.eliminarText}>Eliminar</Text>
              </TouchableOpacity>
              <View style={styles.quantityBtn}>
                <TouchableOpacity
                  style={styles.addBtn}
                  onPress={() => handleQuantityDelete(item.id)}
                  disabled={getQuantity(item.id) == 1 ? true : false}
                >
                  <Ionicons
                    name="remove"
                    size={32}
                    color={`${getQuantity(item.id) == 1 ? "#aeacac" : "#000000"}`}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.delBtn}
                  onPress={() => handleQuantityAdd(item.id)}
                >
                  <Ionicons name="add" size={32} color={"#000000"} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Tu carrito está vacio</Text>
        }
        contentContainerStyle={styles.listContainer}
      />
      <Text style={styles.total}>Total: ${total}</Text>

      <TouchableOpacity style={styles.button} onPress={() => setCart([])}>
        <Text style={styles.buttonText}>Vaciar Carrito</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center ",
    backgroundColor: "#EFEDE1",
    padding: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111",
    marginBottom: 18,
    textAlign: "center",
  },
  card: {
    flexDirection: "row",
    alignContent: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    marginBottom: 12,
    overflow: "hidden",
    elevation: 3,
    padding: 15,
  },
  image: {
    width: 100,
    height: 100,
  },
  info: {
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 12,
    width: 110,
    justifyContent: "center",
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111",
  },
  quantity: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
  },
  price: {
    fontSize: 18,
    color: "#2ecc71",
    marginTop: 6,
    fontWeight: "600",
    textAlign: "left",
  },
  emptyText: {
    fontSize: 20,
    color: "#777",
    textAlign: "center",
    marginTop: 40,
  },
  listContainer: {
    paddingBottom: 20,
  },
  total: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 10,
    marginBottom: 14,
    color: "#111",
  },
  button: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  productOpt: { marginTop: 2, width: 90 },
  eliminarBtn: { flex: 1, alignItems: "center" },
  eliminarText: { fontSize: 18, fontWeight: "700" },
  quantityBtn: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  addBtn: { margin: 3, padding: 2 },
  delBtn: { margin: 3, padding: 2 },
});

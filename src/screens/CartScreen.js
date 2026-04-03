import React, { useContext } from "react";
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
import { ThemeContext } from "../context/ThemeContext";

export default function Cart({ cart, setCart }) {
  const { colors, isDarkMode } = useContext(ThemeContext);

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

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center", 
      backgroundColor: colors.background, // Fondo dinámico
      padding: 30,
    },
    title: {
      fontSize: 26,
      fontWeight: "700",
      color: colors.text, 
      marginBottom: 18,
      textAlign: "center",
    },
    card: {
      flexDirection: "row",
      alignContent: "center",
      backgroundColor: isDarkMode ? "#2c2c2c" : "#ffffff", // Tarjetas oscuras en modo oscuro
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
      color: colors.text, 
    },
    quantity: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.text, 
    },
    price: {
      fontSize: 18,
      color: "#2ecc71", // Mantenemos el color verde para el precio, ya que resalta bien en ambos modos
      marginTop: 6,
      fontWeight: "600",
      textAlign: "left",
    },
    emptyText: {
      fontSize: 20,
      color: colors.text, 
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
      color: colors.text, 
    },
    button: {
      backgroundColor: colors.primary, 
      padding: 15,
      borderRadius: 10,
      alignItems: "center",
    },
    buttonText: { 
      color: colors.textInverse, 
      fontSize: 16, 
      fontWeight: "600" 
    },
    productOpt: { marginTop: 2, width: 90 },
    eliminarBtn: { flex: 1, alignItems: "center" },
    eliminarText: { 
      fontSize: 18, 
      fontWeight: "700",
      color: colors.text 
    },
    quantityBtn: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
    },
    addBtn: { margin: 3, padding: 2 },
    delBtn: { margin: 3, padding: 2 },
  });

  return (
    <View style={dynamicStyles.container}>
      <Text style={dynamicStyles.title}>Mi Carrito</Text>

      <FlatList
        data={cart}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={dynamicStyles.card}>
            <Image source={item.imagelink} style={dynamicStyles.image} />

            <View style={dynamicStyles.info}>
              <Text style={dynamicStyles.name}>{item.name}</Text>
              <Text style={dynamicStyles.quantity}>Cantidad: {item.quantity}</Text>
              <Text style={dynamicStyles.price}>${item.price}</Text>
            </View>
            <View style={dynamicStyles.productOpt}>
              <TouchableOpacity
                style={dynamicStyles.eliminarBtn}
                onPress={() => handleCartDelete(item.id)}
              >
                <Ionicons name="trash" size={50} color={"#f23636"} />
                <Text style={dynamicStyles.eliminarText}>Eliminar</Text>
              </TouchableOpacity>
              <View style={dynamicStyles.quantityBtn}>
                <TouchableOpacity
                  style={dynamicStyles.addBtn}
                  onPress={() => handleQuantityDelete(item.id)}
                  disabled={getQuantity(item.id) == 1 ? true : false}
                >
                  <Ionicons
                    name="remove"
                    size={32}
                    color={`${getQuantity(item.id) == 1 ? "#aeacac" : colors.text}`}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={dynamicStyles.delBtn}
                  onPress={() => handleQuantityAdd(item.id)}
                >
                  <Ionicons name="add" size={32} color={colors.text} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={dynamicStyles.emptyText}>Tu carrito está vacio</Text>
        }
        contentContainerStyle={dynamicStyles.listContainer}
      />
      <Text style={dynamicStyles.total}>Total: ${total}</Text>

      <TouchableOpacity style={dynamicStyles.button} onPress={() => setCart([])}>
        <Text style={dynamicStyles.buttonText}>Vaciar Carrito</Text>
      </TouchableOpacity>
    </View>
  );
}
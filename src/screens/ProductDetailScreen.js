import React, { useContext } from "react";
import {
  View,
  StyleSheet,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { ThemeContext } from "../context/ThemeContext";

export default function ProductDetail({ route, navigation, cart, setCart }) {
  const { id, name, price, imagelink, description } = route.params;
  
  const { colors, isDarkMode } = useContext(ThemeContext);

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

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background, // Fondo de la pantalla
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
      borderColor: colors.primary, 
    },
    infoConainter: {
      backgroundColor: isDarkMode ? "#2c2c2c" : "#fff", 
      marginTop: 20,
      width: 300,
      borderRadius: 10,
      padding: 20,
    },
    name: { 
      fontSize: 30, 
      margin: 2,
      color: colors.text 
    },
    price: { 
      fontSize: 25, 
      margin: 2,
      color: colors.text 
    },
    description: { 
      fontSize: 20, 
      margin: 2,
      color: colors.text 
    },
    button: {
      backgroundColor: colors.primary, 
      padding: 10,
      borderRadius: 10,
      marginTop: 20,
      alignSelf: "center",
      width: 200,
    },
    buttonText: {
      color: colors.textInverse, 
      fontSize: 18,
      fontWeight: "600",
      textAlign: "center",
    },
  });

  return (
    <ScrollView style={dynamicStyles.container}>
      <View style={dynamicStyles.content}>
        <Image source={imagelink} style={dynamicStyles.image} />
        <View style={dynamicStyles.infoConainter}>
          <Text style={dynamicStyles.name}>{name}</Text>
          <Text style={dynamicStyles.price}>${price}</Text>
          <Text style={dynamicStyles.description}>{description}</Text>
        </View>
      </View>

      <TouchableOpacity style={dynamicStyles.button} onPress={handleCartAdd}>
        <Text style={dynamicStyles.buttonText}>Agregar al carrito</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
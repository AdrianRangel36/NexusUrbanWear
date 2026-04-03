import React, { useContext } from "react";
import { View, StyleSheet, Button, Text, Image } from "react-native";
// 1. Importamos el contexto de nuestro tema
import { ThemeContext } from "../context/ThemeContext";

export default function Profile({ navigation }) {
  const { colors, isDarkMode } = useContext(ThemeContext);
  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      alignItems: "center",
      padding: 20,
    },
    image: {
      width: 200,
      height: 200,
      borderRadius: 20,
      resizeMode: "contain",
    },
    userInfo: { 
      backgroundColor: isDarkMode ? "#2c2c2c" : "#fff",
      padding: 10,
      borderRadius: 20,
    },
    name: {
      fontSize: 34,
      color: colors.text, 
    },
    correo: {
      fontSize: 34,
      color: colors.text, 
    },
  });

  return (
    <View style={dynamicStyles.container}>
      <Image source={require("../../assets/logo.png")} style={dynamicStyles.image} />
      <View style={dynamicStyles.userInfo}>
        <Text style={dynamicStyles.name}>Usuario demo</Text>
        <Text style={dynamicStyles.correo}>correo@gmail.com</Text>
      </View>
    </View>
  );
}
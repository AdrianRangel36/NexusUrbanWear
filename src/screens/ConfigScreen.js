import React, { useContext } from "react";
import { View, Text, Button, StyleSheet, TouchableOpacity } from "react-native";
import { ThemeContext } from "../context/ThemeContext";

export default function ConfigScreen() {
  // Extraemos los valores y la función del contexto
  const { isDarkMode, toggleTheme, colors } = useContext(ThemeContext);

  const styles = StyleSheet.create({
    container: {
      flex: 1, // Para que ocupe toda la pantalla
      justifyContent: "flex-start",
      alignItems: "center",
    },
    title: {
      fontSize: 24,
      fontWeight: "bold",
      marginBottom: 20,
    },
    optContainer: {
      flexDirection: "row",
      width: 200,
      height: 50,
      backgroundColor: colors.textInverse,
      justifyContent:'space-between',
      borderRadius:5,
      marginTop:20
    },
    optText: { fontSize: 25, color: colors.text,textAlign:'center',padding:10,paddingLeft:20 },
    Btn: {
      backgroundColor: colors.primary,
      borderRadius: 5,
      width:100,
      justifyContent:'center'
    },
    textBtn: { color: colors.text, fontSize: 25, textAlign: "center" },
  });

  return (
    // Aplicamos el color de fondo dinámico al contenedor principal
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.optContainer}>
        <Text style={styles.optText}>Tema:</Text>
        <TouchableOpacity onPress={toggleTheme} style={styles.Btn}>
          <Text style={styles.textBtn}>{isDarkMode ? "Oscuro" : "Claro"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

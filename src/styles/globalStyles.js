import { StyleSheet } from "react-native";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function useGlobalStyles() {
  const { colors } = useContext(ThemeContext);

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background, 
    },
    shopName: {
      fontSize: 22,
      fontWeight: "700",
      alignSelf: "center",
      marginTop: 10,
      color: colors.text, 
    },
    highlight: {
      fontSize: 26,
      fontWeight: "700",
      alignSelf: "stretch",
      textAlign: "center",
      paddingTop: 10,
      marginTop: 10,
      backgroundColor: colors.primary, 
      color: colors.textInverse, 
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
      backgroundColor: colors.primary, 
      padding: 10,
    },
    btnnavigation: {
      alignSelf: "center",
      backgroundColor: colors.primary, 
      width: 190,
      borderRadius: 15,
      padding: 5,
      marginTop: 20,
      marginBottom: 50,
    },
    btn_nav_text: {
      color: colors.textInverse, 
      textAlign: "center",
      fontSize: 30,
    },
    screenTitle: { 
      fontSize: 30, 
      textAlign: "center", 
      margin: 20,
      color: colors.text, 
    },
    productFlatList: { 
      alignSelf: "center" 
    },
  });
}
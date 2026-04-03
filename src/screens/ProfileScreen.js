import { View, StyleSheet, Button, Text, Image } from "react-native";
import globalstyles from "../styles/globalStyles";
export default function Profile({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={require("../../assets/logo.png")} style={styles.image} />
      <View style={styles.userInfo}>
        <Text style={styles.name}>Usuario demo</Text>
        <Text style={styles.correo}>correo@gmail.com</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFEDE1",
    alignItems: "center",
    padding: 20,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 20,
    resizeMode: "contain",
  },
  userInfo: { backgroundColor: "#fff",padding:10,borderRadius:20 },
  name: {
    fontSize: 34,
  },
  correo: {
    fontSize: 34,
  },
});

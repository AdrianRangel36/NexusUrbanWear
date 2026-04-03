import { View, StyleSheet, FlatList, Text } from "react-native";
import useGlobalStyles from "../styles/globalStyles";
import ProductCard from "../components/ProductCard";

export default function ProductList({ navigation }) {
  const globalstyles = useGlobalStyles();

  const products = [
    {
      id: "1",
      name: "Camisa",
      price: 399,
      description: "Camisa negra con estampado.",
      imagelink: require("../../assets/img_1.png"),
    },
    {
      id: "2",
      name: "Shorts",
      price: 799,
      description: "Shorts negros. Baggy Fit.",
      imagelink: require("../../assets/img_2.png"),
    },
    {
      id: "3",
      name: "Gorra",
      price: 499,
      description: "Gorra color azul con estampado.",
      imagelink: require("../../assets/img_3.png"),
    },
    {
      id: "4",
      name: "Jeans",
      price: 800,
      description: "Jeans color gris. Baggy fit.",
      imagelink: require("../../assets/img_4.png"),
    },
    {
      id: "5",
      name: "Chaqueta",
      price: 1200,
      description: "Chaqueta colo negro",
      imagelink: require("../../assets/img_5.png"),
    },
  ];

  return (
    <View style={globalstyles.container}>
      <Text style={globalstyles.screenTitle}>Catálogo de productos</Text>
      <FlatList
        style={globalstyles.productFlatList}
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            id={item.id}
            name={item.name}
            price={item.price}
            imagelink={item.imagelink}
            screen={"list"}
            navigation={navigation}
            description={item.description}
          />
        )}
      />
    </View>
  );
}
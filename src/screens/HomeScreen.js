import React from "react";
import ProductCard from "../components/ProductCard";
import useGlobalStyles from "../styles/globalStyles";

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";

export default function HomeScreen({ navigation }) {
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
  ];

  return (
    <ScrollView style={globalstyles.container}>
      <Image
        source={require("../../assets/logo.png")}
        style={globalstyles.logo}
      />
      <Text style={globalstyles.shopName}>Nexus Urban Wear</Text>
      
      <Image
        source={{
          uri: "https://www.iamrap.es/asset/thumbnail,992,558,center,center/media/iamrap/images/2023/02/28/2023022816252971837.jpg",
        }}
        style={globalstyles.banner}
      />
      
      <Text style={globalstyles.highlight}>Productos destacados</Text>
      
      <View style={globalstyles.productsPreview}>
        {products.map((item) => (
          <ProductCard
            key={item.id}
            id={item.id}
            name={item.name}
            price={item.price}
            imagelink={item.imagelink}
            screen={"home"}
            navigation={navigation}
            description={item.description}
          />
        ))}
      </View>
      
      <Image
        source={{
          uri: "https://lacallevistealamoda.com/wp-content/uploads/2021/11/4-marcas-streetwear-que-debes-tener-en-tu-radar-esta-temporada-destacada.jpg?w=2048",
        }}
        style={globalstyles.banner}
      />
      
      <TouchableOpacity
        style={globalstyles.btnnavigation}
        onPress={() => navigation.navigate("ProductList")}
      >
        <Text style={globalstyles.btn_nav_text}>Ver catálogo</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
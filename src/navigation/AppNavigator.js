import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import Cart from "../screens/CartScreen";
import ProductDetail from "../screens/ProductDetailScreen";
import ProductList from "../screens/ProductListScreen";
import Profile from "../screens/ProfileScreen";
import { useState } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import ConfigScreen from "../screens/ConfigScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack({ cart, setCart }) {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "Inicio" }}
      />
      <Stack.Screen
        name="ProductList"
        component={ProductList}
        options={{ title: "Productos" }}
      />
      <Stack.Screen name="ProductDetail" options={{ title: "Detalle" }}>
        {(props) => <ProductDetail {...props} cart={cart} setCart={setCart} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const [cart, setCart] = useState([]);
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName = {
              Inicio: "home",
              Carrito: "cart",
              Perfil: "person",
              Configuracion: "construct",
            };
            return (
              <Ionicons name={iconName[route.name]} size={size} color={color} />
            );
          },
        })}
      >
        <Tab.Screen name="Inicio" options={{ headerShown: false }}>
          {() => <HomeStack cart={cart} setCart={setCart} />}
        </Tab.Screen>

        <Tab.Screen name="Carrito">
          {(props) => <Cart {...props} cart={cart} setCart={setCart} />}
        </Tab.Screen>

        <Tab.Screen name="Configuracion" component={ConfigScreen} />
        <Tab.Screen name="Perfil" component={Profile} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

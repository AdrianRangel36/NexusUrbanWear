import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import Cart from "../screens/CartScreen";
import ProductDetail from "../screens/ProductDetailScreen";
import ProductList from "../screens/ProductListScreen";
import Profile from "../screens/ProfileScreen";
import { useState, useContext } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import ConfigScreen from "../screens/ConfigScreen";
import { ThemeContext } from "../context/ThemeContext";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack({ cart, setCart }) {
  const { colors, isDarkMode } = useContext(ThemeContext);

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: isDarkMode ? "#2c2c2c" : "#fff", 
        },
        headerTintColor: colors.text, 
      }}
    >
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
  const { colors, isDarkMode } = useContext(ThemeContext);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarStyle: {
            backgroundColor: isDarkMode ? "#2c2c2c" : "#fff", // Fondo de la barra inferior
            borderTopColor: isDarkMode ? "#111" : "#e0e0e0", // Borde superior sutil
          },
          tabBarActiveTintColor: colors.primary, // Color del icono activo
          tabBarInactiveTintColor: "gray",       // Color del icono inactivo
          
          headerStyle: {
            backgroundColor: isDarkMode ? "#2c2c2c" : "#fff", // Fondo del header de las tabs
          },
          headerTintColor: colors.text, // Color del título en las tabs
          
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
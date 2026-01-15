import React from "react";
import { View, Image, StyleSheet, Pressable } from "react-native";
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";

import Home from "../screens/Home";
import Order from "../screens/Order";
import Leaderboard from "../screens/Leaderboard";
import { Text } from "@gluestack-ui/themed";
import { Ionicons } from "@expo/vector-icons";
import { Alert } from "react-native";

const Drawer = createDrawerNavigator();




// ---------------- CUSTOM DRAWER CONTENT ----------------
function CustomDrawerContent(props) {
  const { state, navigation } = props;

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={{ paddingTop: 0 }}
    >
      {/* 🔵 Top Image */}
      <View style={styles.header}>
        <Image
          source={require("../assets/logo.png")}   // Change to your image
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* 🔵 Drawer Items */}
      {state.routeNames.map((route, index) => {
        const isActive = state.index === index;

        return (
          <DrawerItem
            key={route}
            label={route}
            onPress={() => navigation.navigate(route)}
            labelStyle={{
              color: isActive ? "#fff" : "#888",
              fontSize: 16,
            }}
            style={{
              backgroundColor: isActive ? "#475E3E" : "transparent",
              borderRadius: 10,
              marginHorizontal: 10,
              marginVertical: 4,
            }}
          />
        );
      })}

      <Pressable onPress={() => Alert.alert("Alert", "are you sure to logout?", [
          { text: "cancel", onPress: () => console.log("") },
          {
            text: "logout",
            onPress: () =>
              navigation.reset({ index: 0, routes: [{ name: "login" }] }),
          },
        ])}>

      <View style={{
        width: "100%",
        alignItems: "center",
        marginHorizontal: 20,
        paddingVertical: 100,
        flexDirection: "row"
      }}>
        
          <Ionicons name="log-out-outline" size={30} color={'#FF0000'} />
          <Text color={'#FF0000'}>Logout</Text>
        
      </View>
      </Pressable>
    </DrawerContentScrollView >
  );
}

// ---------------- MAIN DRAWER NAVIGATOR ----------------
export default function AppDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        swipeEnabled: false,
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      drawerType="slide"
      overlayColor="transparent"
      sceneContainerStyle={{ backgroundColor: "#000" }}
      drawerStyle={{
        flex: 1,
        width: "60%",
        backgroundColor: "#e0f6d8ff",
        borderRightWidth: 0,
      }}
    >
      <Drawer.Screen name="Home" component={Home} />
      <Drawer.Screen name="My Orders" component={Order} />
      <Drawer.Screen name="Leaderboard" component={Leaderboard} />
    </Drawer.Navigator>
  );
}

// ---------------- STYLES ----------------
const styles = StyleSheet.create({
  header: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 40,
  },
  logo: {
    width: 150,
    height: 150,
  },
});

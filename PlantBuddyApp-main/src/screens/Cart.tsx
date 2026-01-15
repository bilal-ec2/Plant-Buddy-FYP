import {
  View,
  FlatList,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import React, { useState } from "react";
import {
  Icon,
  Text,
  Pressable,
  Box,
  Image,
  Button,
  ButtonText,
  ModalContent,
  Modal,
  ModalBackdrop,
  ModalHeader,
  ModalCloseButton,
  CloseIcon,
  ModalBody,
  Heading,
  ModalFooter,
} from "@gluestack-ui/themed";
import { ChevronLeftIcon, Trash2 } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import CommonDataService from "../services/common_data";
import { SERVICE_ROUTE } from "../services/endpoints";
import { useFocusEffect } from "@react-navigation/native";
import { useData } from "../hooks/useData";
import moment from "moment";
import AnimatedLottieView from "lottie-react-native";
import { Input } from "@gluestack-ui/themed";
import { InputField } from "@gluestack-ui/themed";

export default function Cart() {
  const commonDataService = new CommonDataService();
  const { userData } = useData();
  const [dataset, setDataset] = useState({ products: [], totalPrice: "" });
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false); // 1. Add Loading State
  const [address, setAddress] = useState("123 Greenway Street, Plant City");
  const [phone, setPhone] = useState("+1 234 567 890");
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const Get_Products = () => {
    setLoading(true); // Start Loading
    const dataset = { email: userData?.email };
    commonDataService
      .fetchData_3(SERVICE_ROUTE.GET_CART_DATA, dataset)
      .then((res) => {
        setDataset({
          products: res?.data,
          totalPrice: calculateTotalPrice(res?.data)?.toString(),
        });
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => setLoading(false)); // Stop Loading
  };

  const Remove_Cart = (productId) => {
    setLoading(true);
    const dataset = {
      _id: productId,
      email: userData?.email,
    };
    commonDataService
      .executeApiCall(SERVICE_ROUTE.REMOVE_DATA_CART, dataset)
      .then(() => {
        Get_Products();
      })
      .catch((error) => {
        Alert.alert("Error", error?.response?.data?.message, [{ text: "OK" }]);
        setLoading(false);
      });
  };

  const PlaceOrder = () => {
     setShowConfirmModal(false)
    setLoading(true); // Start Loading
    const orders = dataset.products.map((item) => ({
      email: userData?.email,
      product_id: item?.data?._id,
      added_date: moment().format(),
      name: item?.data?.name,
      price: item?.data?.price,
      quantity: item?.quantity,
      status: "complete",
    }));

    commonDataService
      .executeApiCall(SERVICE_ROUTE.PLACE_ORDER, { orders })
      .then((res) => {
       
        setShowModal(true); // Show your success Lottie modal
        Get_Products();
      })
      .catch((error) => {
        Alert.alert("Error", error?.response?.data?.message, [{ text: "OK" }]);
      })
      .finally(() => setLoading(false)); // Stop Loading
  };

  useFocusEffect(
    React.useCallback(() => {
      Get_Products();
    }, [])
  );

  const calculateTotalPrice = (products) => {
    return products.reduce(
      (total, item) =>
        total + (parseFloat(item?.data?.price) * item?.quantity || 0),
      0
    );
  };

  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* 2. Loading Overlay */}

      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
      >
        <ModalBackdrop />
        <ModalContent>
          <ModalHeader>
            <Heading size="lg">Confirm Your Order</Heading>
          </ModalHeader>
          <ModalBody>
            <View style={{ gap: 15 }}>
              {/* --- Editable Section --- */}
              <View style={{ gap: 8 }}>
                <Text bold size="sm">
                  Shipping Address
                </Text>
                <Input variant="outline" size="md">
                  <InputField
                    placeholder="Enter delivery address"
                    value={address}
                    onChangeText={(text) => setAddress(text)}
                  />
                </Input>

                <Text bold size="sm" style={{ marginTop: 5 }}>
                  Mobile Number
                </Text>
                <Input variant="outline" size="md">
                  <InputField
                    placeholder="Enter mobile number"
                    keyboardType="phone-pad"
                    value={phone}
                    onChangeText={(text) => setPhone(text)}
                  />
                </Input>
              </View>
              {/* ----------------------- */}

              <View
                style={{
                  height: 1,
                  backgroundColor: "#E5E5E5",
                  marginVertical: 10,
                }}
              />

          
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Text>Total:</Text>
                <Text bold color="#036247">
                  Rs {dataset?.totalPrice}
                </Text>
              </View>
            </View>
          </ModalBody>
          <ModalFooter>
            <Button
              variant="outline"
              action="secondary"
              onPress={() => setShowConfirmModal(false)}
              style={{ marginRight: 10 }}
            >
              <ButtonText>Cancel</ButtonText>
            </Button>
            <Button bg="#475E3E" onPress={PlaceOrder}>
              <ButtonText>Place Order</ButtonText>
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <View style={{ flexDirection: "row", height: "15%" }}>
        <View style={{ width: "35%", justifyContent: "center" }}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={{ paddingHorizontal: 10 }}
          >
            <Icon as={ChevronLeftIcon} size="xl" />
          </Pressable>
        </View>
        <View
          style={{
            width: "30%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text bold>Cart</Text>
        </View>
      </View>

      <View style={{ height: "5%" }}>
        <Text bold size={"2xl"} paddingHorizontal={10} color={"#0D986A"}>
          Your Bag
        </Text>
      </View>

      <View style={{ height: "50%", paddingVertical: 10 }}>
        {/* Success Modal */}
        <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
          <ModalBackdrop />
          <ModalContent>
            <ModalHeader>
              <ModalCloseButton onPress={() => setShowModal(false)}>
                <Icon as={CloseIcon} size="xl" />
              </ModalCloseButton>
            </ModalHeader>
            <ModalBody>
              <View style={{ justifyContent: "center", alignItems: "center" }}>
                <AnimatedLottieView
                  autoPlay
                  loop={false}
                  style={{ width: 200, height: 200 }}
                  source={require("../assets/animation/Success.json")}
                />
                <Text bold alignSelf="center">
                  Order Placed Successfully
                </Text>
              </View>
            </ModalBody>
            <ModalFooter />
          </ModalContent>
        </Modal>

        <FlatList
          data={dataset?.products}
          style={{ paddingHorizontal: 10 }}
          renderItem={({ item }) => (
            <Box bg="#F0F4EF" p="$5" margin={5} borderRadius={13}>
              <View style={{ flexDirection: "row" }}>
                <View style={{ width: "20%" }}>
                  <Image
                    style={{ aspectRatio: 1, resizeMode: "contain" }}
                    source={{ uri: item?.data?.image }}
                    alt={"product"}
                  />
                </View>
                <View
                  style={{ flex: 1, marginLeft: 10, justifyContent: "center" }}
                >
                  <Text color="#000" bold>
                    {item?.data?.name}
                  </Text>
                  <Text size="sm">Quantity: {item?.quantity}</Text>
                  <Text bold color="#0D986A">
                    Rs {parseFloat(item?.data?.price) * item?.quantity}
                  </Text>
                </View>
                <Pressable onPress={() => Remove_Cart(item?.data?._id)}>
                  <Icon color={"red"} as={Trash2} size="xl" />
                </Pressable>
              </View>
            </Box>
          )}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>

      <View
        style={{
          flexDirection: "row",
          paddingHorizontal: 20,
          height: "10%",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text bold size={"2xl"} color={"#0D986A"}>
          Total
        </Text>
        <Text bold size={"xl"} color={"#0D986A"}>
          Rs {dataset?.totalPrice}
        </Text>
      </View>

      <View style={{ paddingVertical: 20, alignItems: "center" }}>
        <Button
          size="lg"
          bg="#0D986A"
          isDisabled={loading}
          onPress={() => setShowConfirmModal(true)}
        >
          <ButtonText>Place Order</ButtonText>
        </Button>
      </View>

      {loading && (
        <View style={styles.loadingOverlay}>
          <Box p="$5" bg="$white" borderRadius="$lg" shadowColor="$black">
            <ActivityIndicator size="large" color="#0D986A" />
            <Text mt="$2" bold>
              Processing...
            </Text>
          </Box>
        </View>
      )}
    </View>
  );
}

// 3. Styles for the Opacity Loading
const styles = StyleSheet.create({
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.4)", // The "Opacity" part
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999, // Ensure it sits on top of everything
  },
});

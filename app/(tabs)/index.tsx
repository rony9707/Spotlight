import { styles } from "@/styles/auth.styles";
import { Link } from "expo-router";
import { Image, Pressable, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hi</Text>
      <Link href={"/notifications"}>Visit Notificatgion</Link>


      <TouchableOpacity onPress={() => alert("touched")}>
        <Text>Press me</Text>
      </TouchableOpacity>

      <Image
        source={require("../../assets/images/icon.png")}
        style={{ width: 100, height: 100 }}
      />

      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1772339164169-4391cd6f0096?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        }}
        style={{ width: 100, height: 100 }}
      />

      <Pressable onPress={() => alert("touched")}>
        <Text>Press me</Text>
      </Pressable>
    </View>
  );
}

import { Image, Text, TouchableOpacity, View } from "react-native";
import { styles } from "../../styles/auth.styles";
import { Link } from "expo-router";

export default function Index() {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello World</Text>
      <TouchableOpacity
      onPress={() => alert("Hello World")}
      >
        <Text>Click me</Text>
      </TouchableOpacity>

      <Image source={require("../../assets/images/icon.png")} style={styles.icon} />

      <Link href={"/notifications"} style={styles.marginBottom}>Visit Notification Screen</Link>
      <Link href={"/profile"}>Visit Profile Screen</Link>
    </View>
  );
}
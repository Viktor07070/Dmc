import { Text, View, Image } from "react-native";
import { Link } from "expo-router"

export default function Contato() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>ola </Text>
      <Image></Image>
      <Text>contato</Text>
      <Link href="/"><Text>Ir para Inicio</Text></Link>
    </View>
  );
}

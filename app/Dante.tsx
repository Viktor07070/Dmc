import { Text, View, Image } from "react-native";
import { Link } from "expo-router"
import { useFonts } from 'expo-font';

export default function Index() {
  const [fontsLoaded] = useFonts({
    'DMC': require('../assets/fonts/Devil May Cry.ttf'),
  });
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{
          fontSize: 50,
          fontFamily: 'DMC'
      }}>Dante </Text>
      <Text>Dante (ダンテ) é um personagem fictício e o protagonista da série de jogos eletrônicos hack and slash Devil May Cry criada e publicada pela Capcom. Nos primeiros quatro jogos, Dante é um mercenário e caçador de demônios, dedicado a por-lhes um fim e a outras forças malignas supernaturais, uma missão que ele faz no sentido de perseguir aqueles que lhe assassinaram a mãe e corromperam-lhe o irmão Vergil. Dante é filho de Sparda, um demônio de grande poder, e como resultado dessa herança possui numerosos poderes que vão para além de qualquer humano, que ele usa em combinação com uma variedade de armas para realizar os seus objetivos.

O personagem também aparece em vários romances Devil May Cry e em volumes mangá; também aparece numa série de televisão anime de 2007. Foi dado um novo inicio à série pela Ninja Theory com um universo alternativo e que mostra um Dante como um jovem adulto que luta contra demônios. Dante também apareceu em outros videojogos como personagem convidado.</Text>
      <Link href="/"><Text>Ir para Nero</Text></Link>
      <Image style={{width:800, height: 500}} source={require("../assets/images/Dantpng.jpg")}/>
    </View>
  );
}

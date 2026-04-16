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
      }}>Sparda </Text>
      <Text>Sparda é o protagonista principal da franquia Devil May Cry. Ele era um poderoso espadachim demoníaco conhecido como o Cavaleiro Sombrio Lendário . Dois mil anos antes dos tempos modernos, ele "despertou para a justiça" e derrotou Mundus e suas legiões sozinho. Ao selar o submundo, percebendo que seu poder havia se tornado forte demais, ele intencionalmente se selou junto com seu próprio poder demoníaco.

Sparda continuaria a influenciar o mundo humano com sua presença, como quando reinou como Senhor Feudal de Fortuna e, antes de seu desaparecimento, casou-se com Eva, que deu à luz seus filhos gêmeos, Dante e Vergil.</Text>
      <Link href="Dante"><Text>Ir para Dante</Text></Link>
      <Image style={{width:1000, height: 500}} source={require("../assets/images/Spardapng.jpg")}/>
    </View>
  );
}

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
      }}>Nero </Text>
      <Text>Nero é um dos principais protagonistas da franquia Devil May Cry. Ele apareceu pela primeira vez como um personagem jogável em Devil May Cry 4, e mais tarde em Devil May Cry 5. Ele foi criado em Fortuna e serviu como um Cavaleiro Sagrado na Ordem da Espada, um grupo religioso que adora Sparda e luta para proteger o mundo dos demônios. Mais tarde, é revelado que ele é filho de Vergil, sobrinho do lendário caçador de demônios Dante e neto do lendário Cavaleiro das Trevas Sparda.

Em Devil May Cry 4, ele é forçado a lutar contra a Ordem depois de encontrar Dante e descobrir uma conspiração para conquistar o mundo com o The Saviaor. Em Devil May Cry 5, Nero é um caçador de demônios mais experiente que desde então iniciou uma filial móvel da Devil May Cry. Ele se defende de uma invasão demoníaca enquanto caça o misterioso Urizen</Text>
      <Link href="/vergil"><Text>Ir para Vergil</Text></Link>
      <Image  source={require("../assets/images/nero.jpg")}/>
    </View>
  );
}

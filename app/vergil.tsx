import { Text, View,Image } from "react-native";
import { Link } from "expo-router"
import { useFonts } from 'expo-font';

export default function vergil() {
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
      }}>Vergil Sparda</Text>
    
      <Text>Vergil é o irmão gêmeo mais velho de Dante e um dos principais antagonistas da franquia Devil May Cry. Após a morte de sua mãe quando ainda eram crianças, Vergil e Dante seguiram caminhos diferentes, com Vergil rejeitando sua humanidade e abraçando sua herança demoníaca, em contraste com seu irmão mais novo, que abraça sua humanidade e rejeita inicialmente o demoníaco. Estoico e reservado, Vergil demonstra disposição para fazer qualquer coisa em sua busca pelo poder de seu pai, Sparda.</Text>
      <Link href="/Sparda"><Text>Ir para o Sparda</Text></Link>
      <Image source={require("../assets/images/vergilpng.jpg")}/>
    </View>
  );
}
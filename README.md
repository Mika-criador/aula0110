PRIMEIRO PASSO: Joguei o comando "npx create-expo-app@latest --example blank"
no MY APP escolho o nome que eu quiser
vai criar todas as pastas que preciso
botão direito na pasta criada "Open in Integrated Terminal"
joga o comando "npx expo start --tunnel"

SEGUNDO PASSO: Instalar e configurar o expo-sqlite
joga no terminal o comando "npx expo install expo-sqlite"

TERCEIRO PASSO: Instalar e configurar o expo-router
joga no terminal o comando "npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar"
Dentro do package.json adicionar ao lado da chave ","main": "expo-router/entry""
ASSIM FICARÃO AS ÚLTIMAS LINHAS:
  "ios": "expo start --ios",
    "web": "expo start --web"
  }------>,"main": "expo-router/entry"<------   ESTA FOI A PARTE ADICIONADA
}
APÓS JOGUE O COMANDO " ,"scheme": "your-app-scheme"" dentro do app.json ao lado da chave como na parte acima

QUARTO PASSO: em MY APP clique com o botão direito, new folder "app", após crie dentro dele 3 NEW FILE "_layout.js", "index.js", "treino.js"

QUINTO PASSO: Dentro de _layout.js jogue o seguinte: 
"import { Stack } from "expo-router";
export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }} />
  );
}"
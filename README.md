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


SALVAR NO GITHUB

ENTRA NO GIT
REPOSITORIES
CLIQUE EM "NEW"
CREATE REPOSITORY

NO TERMINAL:
git init
git add .
git commit -m "aula0110"    
git branch -M main
git remote add origin https://github.com/Mika-criador/aula0110.git
git push -u origin main

PARA ATUALIZAR NOVAS MODIFICAÇÕES:
git add .
git commit -m "atualiza readme"
git push
entra o git e atualiza (F5)
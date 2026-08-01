# Botão Vermelho 🔴

App React Native (Expo) com um único botão vermelho que toca um som ao ser pressionado.

## O que tem no projeto
- `App.js` — tela única com o botão vermelho e a lógica de tocar o som
- `assets/beep.wav` — som curto (bipe) gerado localmente, incluído no projeto
- `app.json` / `package.json` / `babel.config.js` — configuração padrão do Expo

## Como rodar no celular (mais rápido, sem instalar Android Studio)

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Instale o app **Expo Go** no seu Android (disponível na Play Store).
3. Rode o projeto:
   ```bash
   npx expo start
   ```
4. Escaneie o QR Code que aparece no terminal com o app Expo Go.
5. O app abrirá no celular com o botão vermelho — toque nele para ouvir o som.

## Como gerar um APK instalável de verdade

Usando o EAS Build (serviço gratuito da Expo para gerar o `.apk`/`.aab`):

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview
```

Ao final, o EAS te dá um link para baixar o `.apk` e instalar direto no celular.

## Troca o som por outro

Se quiser usar outro som, basta substituir o arquivo `assets/beep.wav` por outro `.wav` ou `.mp3` com o mesmo nome (ou trocar o nome no `require('./assets/beep.wav')` dentro do `App.js`).

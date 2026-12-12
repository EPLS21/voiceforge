# 🎙️ VoiceForge

Alterador de voz ao vivo com **mais de 200 vozes** inspiradas em estilos de anime, séries, filmes e desenhos — incluindo o preset destaque **Narrador Sombrio**, uma voz calma, grave e fria estilo narrador de série policial.

## ⬇ Baixar o APK

**[Baixar VoiceForge.apk](https://github.com/EPLS21/voiceforge/releases/download/apk-latest/VoiceForge.apk)**

O APK é gerado automaticamente pelo GitHub Actions a cada atualização. Ao instalar, pode ser necessário permitir apps de fontes desconhecidas.

## Como usar

1. Abra o app (GitHub Pages ou qualquer servidor estático).
2. Toque em **Ativar microfone** e permita o acesso. Use fone de ouvido!
3. Escolha uma voz na lista ou ajuste tom, eco, distorção e brilho na mão.
4. Para jogar com amigos: crie uma **sala de voz**, passe o código e conversem por ela com o jogo aberto (desligue o microfone dentro do jogo).
5. Também dá para gravar sua voz alterada e baixar o áudio.

## Limite importante do Android

Nenhum app comum consegue alterar a voz **dentro da call de outro jogo** no Android: o sistema isola o microfone de cada app e não oferece um "microfone virtual" como o Windows. Recursos como o alterador de voz do Game Turbo da Xiaomi só funcionam porque fazem parte do sistema da fabricante, com permissão especial.

Por isso o VoiceForge usa uma **sala de voz própria**: seus amigos entram pelo código e ouvem sua voz já alterada, ao vivo, enquanto vocês jogam.

## Sobre as vozes

Todas as vozes são **efeitos originais** (tom, eco, distorção, coro, reverberação) inspirados em estilos e arquétipos — não são cópias nem clonagens de vozes de personagens, atores ou pessoas reais.

## Rodar localmente

```bash
npx serve .
# ou
python3 -m http.server 8000
```

O microfone exige HTTPS ou `localhost`.

## Publicar no GitHub Pages

Em **Settings → Pages**, escolha a branch `main` e a pasta raiz (`/`). O app fica disponível em `https://SEU-USUARIO.github.io/voiceforge/`.

## Tecnologias

- [Tone.js](https://tonejs.github.io/) — efeitos de áudio ao vivo (pitch shift, coro, distorção, eco, reverb)
- [PeerJS](https://peerjs.com/) — sala de voz via WebRTC, sem servidor próprio
- PWA instalável no celular

## Licença

MIT

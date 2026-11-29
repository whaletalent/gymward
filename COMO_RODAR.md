# Como rodar o maxxrep

O projeto tem duas partes que precisam estar de pé:

| Parte       | Onde        | O quê                                                           |
| ----------- | ----------- | --------------------------------------------------------------- |
| **Backend** | `supabase/` | Supabase local (Postgres + Auth + Storage) em containers Docker |
| **App**     | `app/`      | Expo 54 / React Native — roda no celular via **Expo Go**        |

## Pré-requisitos

- Docker rodando
- Supabase CLI (`supabase`)
- Node 20+
- Celular Android com **Expo Go** instalado, na **mesma rede Wi-Fi** do PC

## 1. Subir o backend

```bash
cd ~/Work/Pessoal/maxxrep
supabase start
```

Espere os containers ficarem `healthy` (`docker ps --filter name=supabase`).

> ⚠️ **NUNCA rode `supabase db reset`** — apaga `auth.users` (todas as contas) sem volta.
> Para aplicar migrações novas, use sempre:
>
> ```bash
> supabase migration up
> ```

## 2. Subir o app (Metro)

```bash
cd ~/Work/Pessoal/maxxrep/app
npx expo start
```

Rodando **no terminal interativo**, o QR code aparece na tela. Escaneie com o **scanner do Expo Go** (não a câmera do sistema). Atalhos úteis no terminal do Metro: `r` recarrega o app, `a` abre no Android conectado via USB.

## 3. Se o celular não conectar ("Failed to download remote update")

Esse erro significa que o celular **não alcança o PC** pela rede. Em ordem de tentativa:

1. **Confira a rede**: celular e PC no mesmo Wi-Fi (não use dados móveis nem rede de convidados). Teste no navegador do celular: `http://<IP-do-PC>:8081/status` deve mostrar `packager-status:running`. Descubra o IP do PC com `hostname -I` (primeiro da lista, ex: `192.168.3.10`).
2. **Roteador com isolamento**: roteadores mesh/com "AP isolation"/"isolamento de clientes" bloqueiam celular↔PC. Desative essa opção na config do roteador.
3. **Tunnel (funciona de qualquer rede)**:
   ```bash
   npx expo start --tunnel
   ```
   Na primeira vez pede para instalar `@expo/ngrok` — aceite. O QR passa a usar um URL público temporário.
4. **Cabo USB (mais confiável)**: ative _Depuração USB_ no celular (Configurações → Opções do desenvolvedor), plugue o cabo e:
   ```bash
   adb reverse tcp:8081 tcp:8081
   npx expo start
   # no terminal do Metro, aperte "a" para abrir no device
   ```

> ⚠️ **Tunnel/USB resolvem só o Metro.** O app também fala com o Supabase pelo IP da LAN (passo 4) — se o celular não alcança o PC pela rede, login e dados continuarão falhando. Nesses casos, com USB, adicione também: `adb reverse tcp:54321 tcp:54321` e use `http://127.0.0.1:54321` no `.env` (reinicie o Metro depois).

## 4. IPs — os dois pontos que quebram quando a rede muda

O IP do PC na LAN está **hardcoded em dois lugares**. Se ele mudar (roteador novo, DHCP), ajuste:

1. **`app/.env`** — o app no celular acessa o Supabase por aqui:

   ```
   EXPO_PUBLIC_SUPABASE_URL=http://192.168.3.10:54321
   ```

   Depois de mudar, reinicie o Metro com `npx expo start --clear`.

2. **Imagens dos exercícios** — as `image_url` no banco apontam para o Storage usando o IP da LAN (por isso imagem não pode ser `127.0.0.1`: o celular não resolveria). Se o IP mudou, repopule:
   ```bash
   node tools/populate-exercise-images/populate.mjs
   ```

## 5. Parar tudo

```bash
# Metro: Ctrl+C no terminal dele (ou: lsof -ti:8081 | xargs -r kill)
cd ~/Work/Pessoal/maxxrep && supabase stop   # dados preservados em volumes
```

Galeria de componentes (dev): segure o título do Perfil, ou abra `exp://<IP>:8081/--/dev-ui`.

## Verificações rápidas (sem device)

```bash
cd app && npx tsc --noEmit          # typecheck
# bundle Android compila? (Metro precisa estar rodando)
curl -s -o /dev/null -w "HTTP %{http_code}\n" \
  "http://localhost:8081/node_modules/expo-router/entry.bundle?platform=android&dev=true&minify=false"
# SQL direto no banco:
docker exec -i supabase_db_maxxrep psql -U postgres -d postgres -t -c "select count(*) from exercises;"
```

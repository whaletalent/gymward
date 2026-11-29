// app/src/services/avatarService.ts
import * as ImagePicker from "expo-image-picker";
import { decode } from "base64-arraybuffer";
import { supabase } from "./supabase";
import i18n from "../i18n";
import { AppError } from "../utils/appError";

// Abre a galeria, faz upload do avatar e atualiza profiles.avatar_url.
// Retorna a URL pública (com cache-bust) ou null se o usuário cancelou.
export async function pickAndUploadAvatar(): Promise<string | null> {
  const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!perm.granted) {
    throw new AppError(i18n.t("profile:avatar.permissionDenied"));
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.6,
    base64: true,
  });
  if (result.canceled) return null;

  const asset = result.assets[0];
  if (!asset?.base64) throw new AppError(i18n.t("common:errors.imageRead"));

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new AppError(i18n.t("common:errors.notAuthenticated"));

  const path = `${user.id}/avatar.jpg`;
  const { error: uploadError } = await supabase.storage
    .from("avatars")
    .upload(path, decode(asset.base64), {
      contentType: "image/jpeg",
      upsert: true,
    });
  if (uploadError) throw uploadError;

  const { data: pub } = supabase.storage.from("avatars").getPublicUrl(path);
  const url = `${pub.publicUrl}?t=${Date.now()}`;

  const { error: updateError } = await supabase
    .from("profiles")
    .update({ avatar_url: url })
    .eq("id", user.id);
  if (updateError) throw updateError;

  return url;
}

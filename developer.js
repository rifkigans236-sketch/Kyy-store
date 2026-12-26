import { supabase } from "./supabase-client.js";

export async function developerLogin(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    throw error;
  }

  const { data: admin, error: adminError } = await supabase
    .from("developer_admins")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (adminError || !admin) {
    await supabase.auth.signOut();
    throw new Error("Akun ini bukan Developer PIXELGTPS.");
  }

  return data.user;
}

export async function developerLogout() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getPackages() {
  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .order("id");

  if (error) throw error;
  return data;
}

export async function getPromos() {
  const { data, error } = await supabase
    .from("promos")
    .select("*")
    .order("id");

  if (error) throw error;
  return data;
}

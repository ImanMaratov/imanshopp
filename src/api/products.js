import { supabase } from "../supabaseClient";

// ----------- PRODUCTS -----------
export const getProducts = async () => {
  const { data, error } = await supabase
    .from("products")
    .select("*");
  if (error) throw error;
  return data;
};

export const createProduct = async (product) => {
  const { data, error } = await supabase
    .from("products")
    .insert([product])
    .select();
  if (error) throw error;
  return data;
};

export const updateProduct = async (id, updates) => {
  const { data, error } = await supabase
    .from("products")
    .update(updates)
    .eq("id", id)
    .select();
  if (error) throw error;
  return data;
};

export const deleteProduct = async (id) => {
  const { data, error } = await supabase
    .from("products")
    .delete()
    .eq("id", id);
  if (error) throw error;
  return data;
};

// ----------- CATEGORIES -----------
export const getCategories = async () => {
  const { data, error } = await supabase
    .from("categories")
    .select("*");
  if (error) throw error;
  return data;
};

export const createCategory = async (category) => {
  const { data, error } = await supabase
    .from("categories")
    .insert([category])
    .select();
  if (error) throw error;
  return data;
};

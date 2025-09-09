"use server"

import { revalidatePath } from "next/cache";
import connection from "./database";

export async function ngambilDataUsers() {
  const [users] = await connection.query("select * from user");
  return users;
}

export async function ngambilDataBarang() {
  const [barang] = await connection.query("select * from barang");
  return barang;
}

export async function storeUser(formData)  {
  const name = formData.get("name")
  const email = formData.get("email")



  await connection.execute(
    `insert into user (name, email) values (?, ?)`,
    [name,email]
  )
  revalidatePath("/user")
}

 
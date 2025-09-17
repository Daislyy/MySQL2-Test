"use server";

import { revalidatePath } from "next/cache";
import connection from "./database";

export async function ngambilDataUsers() {
  const [users] = await connection.query("select * from user");
  return users;
}

export async function storeUser(formData) {
  const name = formData.get("name");
  const email = formData.get("email");

  await connection.execute(`insert into user (name, email) values (?, ?)`, [
    name,
    email,
  ]);

 
  revalidatePath("/user");
}


export async function updateUser(formData) {
  const id = formData.get("id");
  const name = formData.get("name");
  const email = formData.get("email");

 

  await connection.execute(`update user set name = ?, email = ? where id = ?`, [
    name,
    email,
    id,
  ]);

  revalidatePath("/user");
}


export async function deleteUser(id) {
  


  await connection.execute(`delete from user where id = ?`, [id]);

  
  await connection.execute("ALTER TABLE user AUTO_INCREMENT = 1;");

  revalidatePath("/user");
}

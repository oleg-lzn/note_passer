"use server";
import { redirect } from "next/navigation";
import { AsyncDatabase } from "promised-sqlite3";

export default async function updateUserName(formData) {
  console.log("updateUserName called with", formData);

  const username = formData.get("username");
  const id = formData.get("id");

  if (!username || !id) {
    throw new Error("Man, you need these id and username!!11");
  }

  const db = await AsyncDatabase.open("./notes.db");
  await db.run(
    `
    UPDATE users
    SET name = ? 
    WHERE id = ?
    `,
    [username, id]
  );

  redirect("/");
}

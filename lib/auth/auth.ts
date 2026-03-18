import { betterAuth } from "better-auth"
import { mongodbAdapter } from "better-auth/adapters/mongodb"
import { MongoClient } from "mongodb"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { initializeUserBoard } from "../init-user-board"

const client = new MongoClient(process.env.MONGODB_URI!)
const db = client.db()

//! для работы в серверном компоненте
export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  //! разрещаем авторизацию по логину / паролю
  emailAndPassword: {
    enabled: true,
  },
  //
  baseURL: process.env.BETTER_AUTH_URL,
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          console.log(222);
          if (user.id) await initializeUserBoard(user.id)
        },
      },
    },
  },
})

export async function getSession() {
  const result = await auth.api.getSession({
    // читаем заголовки
    headers: await headers(),
  })

  return result
}

export async function signOut() {
  const result = await auth.api.signOut({
    headers: await headers(),
  })

  if (result.success) {
    redirect("/sign-in")
  }
}

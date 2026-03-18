import { createAuthClient } from 'better-auth/react'

//! для работы в клиентском компоненте
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_BETTER_AUTH_URL,
})

export const { signIn, signUp, signOut, useSession } = authClient

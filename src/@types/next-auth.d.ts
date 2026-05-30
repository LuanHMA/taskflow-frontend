import NextAuth, { DefaultSession } from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
    interface Session {
        accessToken?: string
        error?: string

        user: {
            id: string
            name?: string | null
            email?: string | null
        } & DefaultSession["user"]
    }

    interface User {
        id: string
        accessToken?: string
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        accessToken?: string
        accessTokenExpires?: number
        refreshToken?: string
        user?: {
            id: string
            name?: string | null
            email?: string | null
        }
        error?: string
    }
}
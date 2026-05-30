import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google"
import z from "zod"

async function refreshAccessToken(token: any) {
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`,
            {
                method: "POST",
                credentials: "include",
            }
        )

        const data = await response.json()

        if (!response.ok) {
            throw data
        }

        return {
            ...token,
            accessToken: data.accessToken,
            accessTokenExpires: Date.now() + 15 * 60 * 1000,
        }
    } catch (error) {
        return {
            ...token,
            error: "RefreshAccessTokenError",
        }
    }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: {
                    type: "email",
                },
                password: {
                    type: "password",
                }
            },
            async authorize(credentials) {
                try {
                    const signInSchema = z.object({
                        email: z.string("Email is required")
                            .min(1, "Email is required")
                            .email("Invalid email"),
                        password: z.string("Password is required")
                            .min(1, "Password is required")
                    })

                    const { email, password } = await signInSchema.parseAsync(credentials)

                    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        credentials: "include",
                        body: JSON.stringify({
                            email,
                            password,
                        }),
                    })

                    const data = await response.json()

                    if (!response.ok) {
                        throw new Error("INVALID_CREDENTIALS")
                    }

                    return {
                        id: data.user.id,
                        name: data.user.name,
                        email: data.user.email,
                        created_at: data.user.created_at,
                        updated_at: data.user.updated_at,
                        accessToken: data.accessToken,
                    }

                } catch (error) {
                    console.log(error)
                    return null
                }
            },
        }),
        Google({
            clientId: process.env.AUTH_GOOGLE_ID!,
            clientSecret: process.env.AUTH_GOOGLE_SECRET!,
        }),
    ],
    callbacks: {
        async jwt({ token, user, account }) {
            /*
                Executa nas seguintes situações:
                    - No login
                    - Em cada request autenticada
                    - Em cada render do session
                    - Em chamadas do auth()
                    - Em useSession()
                    - Em getServerSession()
                    - Em middleware
            */

            const isUserSignedIn = user && account // user e account só existem no momento em que signIn() foi executado

            if (isUserSignedIn) {   
                return {
                    ...token,
                    accessToken: user.accessToken,
                    accessTokenExpires: Date.now() + 15 * 60 * 1000,
                    user,
                }
            }

            if (token.accessTokenExpires && (Date.now() < token.accessTokenExpires)) {
                return token
            }

            return refreshAccessToken(token)
        },

        async session({ session, token }) {
            session.user = token.user as any
            session.accessToken = token.accessToken
            session.error = token.error

            return session
        },
    },
    pages: {
        signIn: "/login",
        error: "/login",
    },
    session: {
        strategy: "jwt",
    }
})



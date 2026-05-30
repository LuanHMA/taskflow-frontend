'use client'

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "react-toastify"

export function LoginForm() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const { push } = useRouter()

    async function handleLogin() {
        setLoading(true)
        const result = await signIn("credentials", {
            email,
            password,
            redirect: false,
        })

        if (result.error) {
            toast.error("Invalid credentials")
        }

        if (result.ok) {
            push("/dashboard")
            toast.success("Login successful")
        }

        setLoading(false)
    }

    async function handleGoogleLogin() {
        await signIn("google", {
            callbackUrl: "/dashboard",
        })
    }

    return (
        <div className="flex min-h-screen items-center justify-center">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Login to your account</CardTitle>
                    <CardDescription>
                        Enter your email below to login to your account
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    required
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    required
                                    placeholder="**********"
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-4 pt-6">
                            <Button type="button" className="w-full" onClick={handleLogin} disabled={loading}>
                                {loading ? "Loading..." : "Login"}
                            </Button>
                            <Button type="button" variant="outline" className="w-full" onClick={handleGoogleLogin}>
                                Login with Google
                            </Button>
                        </div>
                    </form>
                </CardContent>

            </Card>
        </div>
    )
}

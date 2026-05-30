import { auth } from "@/lib/auth"

export default async function Dashboard() {
    const session = await auth()

    console.log(session)

    return (
        <div>
            {session?.user?.name}
        </div>
    )
}
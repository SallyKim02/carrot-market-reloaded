import db from "@/lib/db";
import getSession from "@/lib/session";
import { notFound, redirect } from "next/navigation";

async function getUser() {
    const session = await getSession();
    if (session.id) {
        const user = await db.user.findUnique({
            where: {
                id: session.id
            },
        });
        if (user) {
            return user;
        }
    }
    notFound(); //user을 찾을 수 없는 경우 -- session이 id 안 가지고 있을 때 404status를 return 한대
}

export default async function Profile() {
    const user = await getUser();
    const logOut = async () => {
        "use server";
        const session = await getSession();
        await session.destroy(); //cookies 없애는 역할
        redirect("/");
    }
    return (
        <div>
            <h1>Welcome! {user?.username}</h1>;
            <form action={logOut}>
                <button>Log out</button>
            </form>
        </div>
    );
}
"use server";

import { PASSWORD_MIN_LENGTH, PASSWORD_REGEX, PASSWORD_REGEX_ERROR } from "@/lib/constants";
import db from "@/lib/db";
import { use } from "react";
import { email, z } from "zod";
import bcrypt from "bcrypt"
import getSession from "@/lib/session";
import { redirect } from "next/navigation";

const checkEmailExists = async (email: string) => {
    //find a user with the email
    const user = await db.user.findUnique({
        where: {
            email,
        },
        select: {
            id: true,
        }
    });
    /*if (user) {
        return true
    } else {
        return false
    }*/
    return Boolean(user)
};

const formSchema = z.object({
    email: z.string().email().toLowerCase().refine(checkEmailExists, "이 이메일을 사용하는 계정이 존재하지 않습니다"),
    password: z.string({
        error: (issue) =>
            issue.input === undefined
                ? "비밀번호를 입력하세요."
                : "비밀번호는 문자열이어야 합니다.",
    })
    //.min(PASSWORD_MIN_LENGTH)
    //.regex(PASSWORD_REGEX, PASSWORD_REGEX_ERROR)
});

export async function login(prevState: any,
    formData: FormData) {
    const data = {
        email: formData.get("email"),
        password: formData.get("password"),
    }
    const result = await formSchema.safeParseAsync(data);
    if (!result.success) {
        return z.flattenError(result.error);
    } else {
        //if the user is found, check password hash
        const user = await db.user.findUnique({
            where: {
                email: result.data.email
            },
            select: {
                password: true,
                id: true
            }
        });
        const ok = await bcrypt.compare(
            result.data.password, user!.password ?? "xxxx"); //사용자가 입력한 비밀번호와 해상된 비밀번호를 비교할 때 사용한다
        if (ok) {  //redirect "/profile"
            const session = await getSession();
            session.id = user!.id
            await session.save();
            redirect("/profile")
        }
        else {
            return {
                fieldErrors: {
                    password: ["비밀번호가 틀렸습니다"],
                    email: [],
                }
            }
        }
        //log the user in
    }
};

"use server";
import bcrypt from "bcrypt";
import { PASSWORD_MIN_LENGTH, PASSWORD_REGEX, PASSWORD_REGEX_ERROR } from "@/lib/constants";
import db from "@/lib/db";
import { z } from "zod"; /*zod를 활용하면 if,else 식으로 하나하나 정의하지 않아도 된다 zod가 스키마 보고 그 틀에 맞나 자동으로 검사 */
import { redirect } from "next/navigation";
import getSession from "@/lib/session";
/*유효성 검사 */

const checkUsername = (username: string) =>
    !username.includes("potato");

const CheckPasswords = ({ password, confirm_password }: { password: string, confirm_password: string }) => password
    === confirm_password


//check; if the email is already used

const formSchema = z
    .object({
        username: z
            .string({
                error: (issue) =>
                    issue.input === undefined
                        ? "This field is required?" // required_error 역할 강의에서는 zod.3 현재 zod.4라 교정됨
                        : "Username must be a string!", // invalid_type_error 역할
            })
            .toLowerCase()
            .trim()
            //.transform((username) => {return `🔥${username}🔥`}
            .refine(checkUsername, "No potatoes allowed"),
        email: z.string().email().toLowerCase(),
        password: z.string().min(PASSWORD_MIN_LENGTH),//.regex(PASSWORD_REGEX, PASSWORD_REGEX_ERROR),
        confirm_password: z.string().min(PASSWORD_MIN_LENGTH).regex(PASSWORD_REGEX)
    }) //show an error to user  
    .superRefine(async ({ username }, ctx) => {
        const user = await db.user.findUnique({
            where: {
                username
            },
            select: {
                id: true
            },
        });
        if (user) {
            ctx.addIssue({
                code: "custom",
                message: "이미 사용 중인 사용자 이름입니다",
                path: ["username"],
                fatal: true
            });
            return z.NEVER; //상위 유효성 검사가 통과하지 못하면 아래의 항목들은 검사하지 않도록
        }
    })
    .superRefine(async ({ email }, ctx) => {
        const user = await db.user.findUnique({
            where: {
                email
            },
            select: {
                id: true
            },
        });
        if (user) {
            ctx.addIssue({
                code: "custom",
                message: "이미 사용 중인 이메일입니다",
                path: ["email"],
                fatal: true
            });
            return z.NEVER; //상위 유효성 검사가 통과하지 못하면 아래의 항목들은 검사하지 않도록
        }
    })
    .refine(CheckPasswords, {
        message: "비밀번호와 비밀번호 확인이 동일해야 합니다",
        path: ["confirm_password"]
    });
/*refine이 superRefine 하위에 있어서, superrefine 유효성 검사 통과하지 못하면 그냥 refine으로는 차례가 오지 않는다*/

export async function createAccount(prevState: any, formData: FormData) {
    const data = {
        username: formData.get("username"),
        email: formData.get("email"),
        password: formData.get("password"),
        confirm_password: formData.get("confirm_password"),
    };
    const result = await formSchema.safeParseAsync(data); //await 하고 싶으면 async가 필요하다 그럴 때 safeParseaAsync 쓰면 됨
    if (!result.success) {
        return z.flattenError(result.error);
    } else {
        const hashedPassword = await bcrypt.hash(result.data.password, 12);
        /*hashFunction:아무 길이의 데이터를 넣어도 항상 고정된 길이의 결과값(해시 값, hash) 을 만들어주는 수학적 함수. 
        데이터를 압축해서 짧고 고유한 지문처럼 만드는 도구 */

        //hash password
        const user = await db.user.create({ //새로 생성된 user을 우리에게 줌 해쉬패스워드~!
            data: {
                username: result.data.username,
                email: result.data.email,
                password: hashedPassword
            },
            select: {
                id: true,
            },
        });
        //log the user in - 사용자에게 쿠키 주는 건데 유저id가 쿠키래  cookies({id:6}) 이런 거! 사용자에게 쿠키 주면 우리가 뭐 안해도 다음번에 브라우저가 자동적으로 해당 쿠키를 서버로 보낸대
        //iron-session 설치함
        const session = await getSession();
        //@ts-ignore
        session.id = user.id
        await session.save();
        //redirect"/home" ===> 이것들 모두 zod의 유효성 검사로 넘겨버렸다 오!
        redirect("/profile");
    }
}
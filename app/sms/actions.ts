"use server";

import { z } from "zod";
import  validator from "validator";
import { redirect } from "next/navigation";
//validaor:문자열 유효성 검사 라이브러리 npm i validator, npm i --save-dev @types/validator

const phoneShema = z.string().trim().refine(phone => validator.isMobilePhone(phone, "ko-KR"), "휴대폰 번호 형식이 올바르지 않습니다");
const tokenSchema = z.coerce.number().min(100000).max(999999);

//값 변환: transform(), 타입 강제 변환:coerce()

interface ActionState{
    token: boolean;
}

export async function smsLogin(prevState:ActionState, formData:FormData) {
    const phone = formData.get("phone");
    const token = formData.get("token");
   if(!prevState.token){
     const result = phoneShema.safeParse(phone); 
     if(!result.success){
        //Zod4버전 이상 사용할 경우 result.error.flatten()-> z.flattenError() or z.treeifyError() 사용하면 된당ㄴ
        return { 
            token: false,
            error:z.flattenError(result.error)
        };
        } else {
            return{
                token: true,
            }; /*잘 못된 넘버 입력하면 validation false되는 것 token 넘어오지 않는다 */
        }
        } else {
            const result = tokenSchema.safeParse(token);
            if(!result.success){ 
                return { 
                    token:true,
                    error:z.flattenError(result.error), 
                }; 
            } else {
                redirect("/");
            }
        }
}
"use client";

import { useFormStatus } from "react-dom";

interface ButtonProps {
    text: string;
}


export default function Button({ text }
    : ButtonProps) {
    const { pending } = useFormStatus(); /*pendig- pending 상태인지 알려줌 function이 끝난 여부를 알려줌
    근데 이 hook는 action 실행하는 form과 같은 곳에서는 사용할 수 없음. form의 자식에서만 사용 가능 ! 자동으로 부모form을 찾는대... login page에 있는 action*/
    return (
        <button
            disabled={pending}
            className="primary-btn h-10
        disabled:bg-neutral-400 disabled:text-neutral-300
        disabled:cursor-not-allowed">
            {pending ? "로딩 중" : text}
        </button>
    );
}
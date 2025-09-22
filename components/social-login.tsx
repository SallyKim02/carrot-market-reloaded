import { ChatBubbleOvalLeftEllipsisIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

export default function
SocialLogin() {
    return(
    <>
        <div className="w-full h-px bg-neutral-500"/>
        <div className="flex flex-col gap-3">
            <Link
            className="primary-btn flex h-10
            items-center justify-center gap-3"
            href="/github/start"
            >
            <svg /*github로고 부분*/
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-6 w-6"
              fill="currentColor"
            >
              <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.14c-3.22.71-3.9-1.39-3.9-1.39-.53-1.34-1.3-1.7-1.3-1.7-1.06-.73.08-.72.08-.72 1.18.08 1.8 1.21 1.8 1.21 1.04 1.79 2.73 1.27 3.39.97.11-.76.41-1.27.75-1.56-2.57-.3-5.28-1.29-5.28-5.76 0-1.27.45-2.31 1.2-3.13-.12-.3-.52-1.52.12-3.17 0 0 .98-.31 3.2 1.19a11.08 11.08 0 0 1 5.82 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.65.24 2.87.12 3.17.75.82 1.2 1.86 1.2 3.13 0 4.48-2.72 5.46-5.31 5.76.42.36.8 1.07.8 2.16v3.2c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5z" />
            </svg>
                <span>Continue with Github
                </span>
            </Link>
            <Link
            className="primary-btn flex h-10
            items-center justify-center gap-3"
            href="/sms"
            >
            <span>
                <ChatBubbleOvalLeftEllipsisIcon /*Heroicon의 react 아이콘 컴포넌트*/
                className="h-6 w-6" />
                </span>
                <span>Continue with SMS
                </span>
            </Link>
        </div>
    </>);
}
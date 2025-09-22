import { InputHTMLAttributes } from "react";

interface InputProps {
    name:string;
    errors?: string[];
}

export default function Input ({  
    errors = [],
    name,
    ...rest
    //효율을 위해 min,max, 어쩌구 다 따로 안 적고 rest 한 번에//
}:InputProps & InputHTMLAttributes<HTMLInputElement>) {
    return(
        <div className="flex flex-col gap-2">
            <input 
            name={name}
            className="bg-transparent rounded-md
            w-full h-10 px-2 focus:outline-none ring-1
            focus:ring-4 transition ring-neutral-200
            focus:ring-orange-500 border-none
            placeholder:text-neutral-400"
            {...rest}
            />
            {errors.map((error, index) => (
                <span key={index} className="text-red-500
                font-medium">
                    {error}    
                </span>
            ))}
        </div>
    );
}
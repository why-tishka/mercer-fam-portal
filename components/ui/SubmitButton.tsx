"use client";

import { motion } from "framer-motion";

type Props = {

    children:React.ReactNode;

};

export default function SubmitButton({

children

}:Props){

return(

<motion.button

whileHover={{

scale:1.03

}}

whileTap={{

scale:.97

}}

type="submit"

className="

mt-4

w-full

rounded-2xl

bg-red-600

py-4

font-bold

text-white

shadow-[0_0_35px_rgba(255,0,0,.35)]

transition

hover:bg-red-500

"

>

{children}

</motion.button>

)

}
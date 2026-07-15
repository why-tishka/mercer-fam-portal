type Props = {

    children: React.ReactNode;

};

export default function Label({

    children,

}:Props){

    return(

        <label
        className="
        mb-3
        block
        text-sm
        font-semibold
        uppercase
        tracking-[.18em]
        text-red-300
        "
        >

            {children}

        </label>

    )

}
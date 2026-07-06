export default function Button({

    children,

    ...props

}){

    return(

        <button

            {...props}

            className="w-full bg-yellow-400 hover:bg-yellow-500 rounded-lg p-3 font-bold transition"

        >

            {children}

        </button>

    )

}
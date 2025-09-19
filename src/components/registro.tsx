import "../css/fundo.css"

export default function Fundo(){
    return(
        <div>
            <div className="text-center text-[40px] text-stone-300 pt-20">REGISTRE-SE PARA A <span className="text-red-500 flex-i">BATALHA</span></div>
            <div className="flex justify-center h-screen items-center pb-60 ">
                <form className="flex justify-center items-center bg-gray-500 h-[200px] w-[300px] flex-col gap-4 rounded-[6px]">
                    <input className="pl-2 rounded-[2px]" type="text" placeholder="Digite seu nome"></input>
                    <input className="pl-2 rounded-[2px]" type="text" placeholder="Digite sua senha"></input>

                </form>
            </div>
        </div>
    )
}
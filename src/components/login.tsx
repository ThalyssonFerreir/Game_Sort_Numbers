import { useNavigate } from "react-router-dom"
import "../css/loginAndRegistro.css"

export default function Login(){
    const navigate = useNavigate()

    const forInicio = () => {
        navigate("/Inicio")
    }
    const forRegistro = () => {
        navigate("/Registro")
    
    }

    return(
        <div className="fundo">
            <div className="text-center text-[40px] text-stone-300 pt-20">FAÇA LOGIN PARA A <span className="text-red-500 flex-i">BATALHA</span></div>
            <div className="flex justify-center h-screen items-center pb-60 ">
                <form className="flex justify-center items-center bg-gray-500 h-[350px] w-[350px] flex-col gap-10 rounded-[6px]">
                    <h1 className="text-[23px] text-stone-800">Logue com o seu guerreiro</h1>
                    <input className="pl-2 rounded-[2px]" type="text" placeholder="Digite seu nome"></input>
                    <input className="pl-2 rounded-[2px]" type="text" placeholder="Digite sua senha"></input>
                    <button type="button" onClick={forInicio} className="bg-white h-[30px] w-[100px] rounded-[2px] text-stone-600">Entrar</button>
                    <span><button type="button" onClick={forRegistro} className="underline text-gray-800 decoration-blue-500 hover:decoration-blue-800 hover:text-sky-800">Clique aqui</button> para se registrar</span>              
                </form>
            </div>
        </div>

    )
}
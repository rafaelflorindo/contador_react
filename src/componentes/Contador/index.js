import { useState } from "react"
import './index.css'

export default function Contador() {
    const [count, setCount] = useState(0);
    const [mensagem, setMensagem] = useState('')

    function incrementar(){
        if(count >= 10){
            return setMensagem("Não é possível incrementar número acima de 10.")
        }
        setMensagem('')
        setCount(count + 1)
    }

    function decrementar(){
        if(count <= 0){
            return setMensagem("Não é possível decrementar número abaixo de 0.")
        }
        setMensagem('')
        setCount(count - 1)
    }
    function resetar(){
        if(count == 0 ){
            return setMensagem("O contador já está zerado.")
        }
        setMensagem('')
        setCount(0)
    }
    return (
        <div className="contadorContainer">
            <div className="cont">
                {mensagem ? <p className="mensagemErro">{mensagem}</p> : null}
                <button onClick={() => incrementar()}>+</button>
                {
                    count ? <h1>{count}</h1> : 0 //null
                }
                <button onClick={() => decrementar()}>-</button>
            </div>
            <button onClick={() => resetar()}>Resetar</button>
            <p className="credito">Desenvolvido por: Rafael Florindo - 2026</p>
        </div>
    )
}
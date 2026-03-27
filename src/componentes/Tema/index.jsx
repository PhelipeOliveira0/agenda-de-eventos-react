import './tema.css'

export function Tema(props){
    return <h3 className='titulo-tema'>{props.tema.nome}</h3>
}
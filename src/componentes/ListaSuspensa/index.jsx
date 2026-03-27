import './listaSuspensa.css'

export function ListaSuspensa(props){
    return(
        <select id={props.id} name={props.name} className='listaSuspensaForm' defaultValue="">
            <option value="" disabled>Selecione uma opcão</option>
            {props.temas.map((tema)=>{
                return <option key={tema.id} value={tema.id}>
                    {tema.nome}
                </option>
            })}
        </select>
    )
}
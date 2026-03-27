import './campoDeEntrada.css'

export function CampoDeEntrada(props){
  return(
     <input {...props} className='campo-entrada-formulario'>{props.children}</input>
  )
}
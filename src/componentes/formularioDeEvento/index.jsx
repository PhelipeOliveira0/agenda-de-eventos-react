import {TituloFormulario} from '../tituloFormulario';
import {CampoDeFormulario} from '../campoDeFormulario';
import {Label} from '../label';
import {CampoDeEntrada} from '../campoDeEntrada';
import "./formularioDeEvento.css";
import { Botao } from '../botao';
import { ListaSuspensa } from '../ListaSuspensa';

export function FormularioDeEvento({temas, aoSubmeter}){

  function aoFormSubmetido(formData){
    const evento = {
      capa: formData.get('capaEvento'),
      tema: temas.find((item)=>{
        return item.id == formData.get("temasEvento")
      }),
      data: new Date(formData.get('dataEvento')),
      titulo: formData.get('nomeEvento')
    }
    aoSubmeter(evento)
  }

  return(
    <form className="form-evento" action={aoFormSubmetido}>
      <TituloFormulario>Preencha para criar um evento:</TituloFormulario>
      <div className='campos'>
        <CampoDeFormulario>
          <Label htmlFor="nomeEvento">Qual é o nome do evento?</Label>
          <CampoDeEntrada type="text" id="nomeEvento" name='nomeEvento' placeholder='Summer dev hits '/>
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="dataEvento">Data do evento</Label>
          <CampoDeEntrada type="date" id="dataEvento" name='dataEvento'/>
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="dataEvento">Qual o endereço da imagem da capa?</Label>
          <CampoDeEntrada type="text" id="capaEvento" name='capaEvento' placeholder='http://...'/>
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="temasEvento">Tema do evento</Label>
          <ListaSuspensa id="temasEvento" name='temasEvento' temas={temas}/>
        </CampoDeFormulario>
        <div className='acoes'>
          <Botao>Crie evento</Botao>
        </div>

      </div>
    </form>
  )
}
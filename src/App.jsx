import { useState } from 'react'
import './App.css'
import {FormularioDeEvento} from './componentes/formularioDeEvento';
import { Tema } from './componentes/Tema';
import { Banner } from './componentes/Banner';
import { CardEvento } from './componentes/CardEvento';

function App() {

  const temas = [
     {
      id: 1,
      nome: 'front-end'
     },{
      id: 2,
      nome: 'back-end'
     },{
      id: 3,
      nome: 'devops'
     },{
      id: 4,
      nome: 'inteligência artificial'
     },{
      id: 5,
      nome: 'data science'
     },{
      id: 6,
      nome: 'cloud'
     }
  ]

  const [eventos, setEventos] = useState([
    {
      capa: './modelo.png',
      tema: temas[0],
      data: new Date(),
      titulo: 'Mergulhando no front-end '
    } 
  ])

  function adicionarEvento(evento){
    setEventos([...eventos, evento])  
  }


  return (
    <main>
      <header>
        <img src="/logo.png" alt="Logo da tecboard" />
      </header>
      <Banner/>
      <FormularioDeEvento temas={temas} aoSubmeter={adicionarEvento}/>
      <section className="container">
        {temas.map(function(tema){
          if(!eventos.some((evento)=>{
            return evento.tema.id == tema.id
          })){
            return null;
          }
          return(
            <section key={tema.id}>
              <Tema tema={tema}/>
              <div className="eventos">
                {eventos.filter((item)=>{
                    return item.tema.id == tema.id
                  }).map((item, index)=>{
                    return <CardEvento evento={item} key={index}/>
                })}
              </div>
            </section>
          )
        })}
      </section>
    </main>
  )
}

export default App

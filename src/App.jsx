import React from 'react'
import Tarjeta from './components/Tarjeta/Tarjeta'
import imagen1 from "./assets/images/imagen1.jpg";
import imagen2 from "./assets/images/imagen2.jpg";
import imagen3 from "./assets/images/imagen3.jpg";
import imagen4 from "./assets/images/imagen4.jpg";
import './App.css';

function App() {

  return (
    <div className='contenedor-tarjetas'>
      <Tarjeta nombre="Fausto" profesion="Programador" imagen={imagen1} descripcion="Desarrollador full stack, Técnico Universitario en Programación"/>
      <Tarjeta nombre="Laura" profesion="Recursos humanos" imagen={imagen3} descripcion="Recruiter en IT, Psicóloga"/>
      <Tarjeta nombre="Karina" profesion="Programadora" imagen={imagen4} descripcion="Desarrolladora backend, Ingeniera en Sistemas"/>
      <Tarjeta nombre="Mario" profesion="Ingeniero QA" imagen={imagen2} descripcion="QA Automation, Técnico en Sistemas"/>
    </div>
  )
}

export default App



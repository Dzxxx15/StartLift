
import { useState } from 'react';
import './App.css'

import SeuNome from './componentes/SeuNome'
import Saudacao from './componentes/Saudacao.jsx';

function App() {

  const [nome, setNome] = useState("");

  return (
    <div className='App' >
      <SeuNome setNome={setNome}/>
      <Saudacao nome={nome}/>
    </div>
  )
}

export default App
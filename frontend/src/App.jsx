
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Nav from './Components/pages/Principal/Nav/Nav.jsx';
import Trucks from './Components/pages/Principal/botoes/foodTrucks/trucks.jsx';
import Culinaria from './Components/pages/Principal/botoes/culinarias/culinaria.jsx';
import { SobreNos } from './Components/pages/SobreNos/SobreNos.jsx';
import CadastroCliente from './Components/pages/Cadastro/cliente/Cadastro.jsx';
import CadastroChef from './Components/pages/Cadastro/chef/Cadastro.jsx';
import CadastroFuncionarios from './Components/pages/Cadastro/Funcionarios/cadastro.jsx';
import Funcionario from './Components/pages/redirecionar/funcionario.jsx';
import Chef from './Components/pages/redirecionar/Chef.jsx';
import Cliente from './Components/pages/redirecionar/Cliente.jsx';
import Inicio from './Components/pages/redirecionar/inicio.jsx';
import ClientePerfil from './Components/pages/Perfil/Cliente.jsx';

import Header from './Components/pages/Principal/Header/Header.jsx';
import Body from './Components/pages/Principal/Body/Body.jsx';
import './App.css';

function App() {
  return (
    <>
    <Router> 
      <Header />
      <Routes>
        <Route path="/" element={
          <>
            <Nav />
            <Body />
          </>
        } />
        <Route path="/trucks" element={<Trucks />} />
        <Route path="/culinaria" element={<Culinaria />} />
        <Route path="/sobreNos" element={<SobreNos />} />
        <Route path="/cadastroCliente" element={<CadastroCliente />} />
        <Route path="/cadastroChef" element={<CadastroChef />} />
        <Route path="/cadastroFuncionarios" element={<CadastroFuncionarios />} />
        <Route path="/funcionario" element={<Funcionario />} />
        <Route path="/chef" element={<Chef />} />
        <Route path="/cliente" element={<Cliente />} />
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/clientePerfil" element={<ClientePerfil />} />


      </Routes>
    </Router>
    </>
  );
}

export default App;

/**
 * 
 * 
 */
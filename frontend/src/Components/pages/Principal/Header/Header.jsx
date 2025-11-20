import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './header.css';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const estaNaHome = location.pathname === '/';
  const estaNoCadastro = location.pathname === '/cadastroCliente';
  const estaNoSobreNos = location.pathname === '/sobreNos';

  const irParaHome = () => {
    if (!estaNaHome) {
      setSelected(0);
      fecharPopups();
      navigate('/');
    }
  };

  const cadastroCliente = () => {
    fecharPopups();
    navigate('/cadastroCliente');
  };

  const cadastroChef = () => {
    fecharPopups();
    navigate('/cadastroChef');
  };

  const CadastroFuncionarios = () => {
    fecharPopups();
    navigate('/cadastroFuncionario');
  };

  const sobreNos = () => {
    navigate('/sobreNos');
  };

  const irParaPerfil = () => {
    navigate('/clientePerfil');
  };

  const [selected, setSelected] = useState(0);
  const [mostrarCadastro, setMostrarCadastro] = useState(false);
  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [usuarioLogado, setUsuarioLogado] = useState(false);

  useEffect(() => {
    const autenticado = localStorage.getItem("usuarioAutenticado") === "true";
    setUsuarioLogado(autenticado);
  }, [location.pathname]);

  const toggleCadastro = () => {
    setSelected(1);
    setMostrarCadastro(!mostrarCadastro);
    setMostrarLogin(false);
  };

  const toggleLogin = () => {
    setSelected(2);
    setMostrarLogin(!mostrarLogin);
    setMostrarCadastro(false);
  };

  const fecharPopups = () => {
    setMostrarCadastro(false);
    setMostrarLogin(false);
    setSelected(null);
  };

  return (
    <div className="header-container">
      <h1>T-Chef</h1>
      <div className="botoes">
        <button
          className={`btn-nav ${estaNaHome ? 'ativo' : 'inativo'}`}
          onClick={irParaHome}
        >
          Página Principal
        </button>

        {!usuarioLogado && (
          <div className="botao-com-popup">
            <button
              className={`btn-nav ${estaNoCadastro || selected === 1 ? 'ativo' : 'inativo'}`}
              onClick={toggleCadastro}
            >
              Cadastro
            </button>
            {mostrarCadastro && (
              <div className="caixa-modal">
                <h2>Cadastro</h2>
                <ul>
                  <li><button onClick={CadastroFuncionarios}>Funcionário</button></li>
                  <li><button onClick={cadastroCliente}>Cliente</button></li>
                  <li><button onClick={cadastroChef}>Chef</button></li>
                </ul>
                <button className="botao-fechar" onClick={fecharPopups}>Fechar</button>
              </div>
            )}
          </div>
        )}

        {!usuarioLogado && (
          <div className="botao-com-popup">
            <button
              className={`btn-nav ${selected === 2 ? 'ativo' : 'inativo'}`}
              onClick={toggleLogin}
            >
              Login
            </button>
            {mostrarLogin && (
              <div className="caixa-modal">
                <h2>Login</h2>
                <ul>
                  <li><button onClick={fecharPopups}>Entrar como Cliente</button></li>
                  <li><button onClick={fecharPopups}>Entrar como Funcionário</button></li>
                  <li><button onClick={fecharPopups}>Entrar como Empresa</button></li>
                </ul>
                <button className="botao-fechar" onClick={fecharPopups}>Fechar</button>
              </div>
            )}
          </div>
        )}

        {usuarioLogado && (
          <button
            className={`btn-nav ${location.pathname === '/clientePerfil' ? 'ativo' : 'inativo'}`}
            onClick={() => {
              if (location.pathname !== '/clientePerfil') {
                fecharPopups();
                irParaPerfil();
              }
            }}
          >
            Perfil
          </button>
        )}

        <button
          className={`btn-nav ${estaNoSobreNos || selected === 3 ? 'ativo' : 'inativo'}`}
          onClick={() => {
            fecharPopups();
            sobreNos();
          }}
        >
          Sobre Nós
        </button>
      </div>
    </div>
  );
};

export default Header;
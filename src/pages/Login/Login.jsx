import React, { useState } from "react";
import { FloatLabel } from "primereact/floatlabel";
import { InputText } from "primereact/inputtext";
import "./Login.css";
import { Button } from "primereact/button";
import { Link } from "react-router-dom";

function Login() {
    const [usuario, setUsuario] = useState('');
    const [senha, setSenha] = useState('');

    function handleLogin() {
        const storedUser = JSON.parse(localStorage.getItem('User'));

        if (!usuario || !senha) {
            alert('Por favor, preencha todos os campos antes de fazer login.');
            return;
        }

        if (storedUser && storedUser.usuario === usuario && storedUser.senha === senha) {
            alert('Login bem-sucedido!');
            
            if (storedUser.Cargo === 'Aluno') {
                window.location.href = '/dashboard-aluno';
            }else if (storedUser.Cargo === 'Professor') {
                window.location.href = '/dashboard-prof';
            }else if (storedUser.Cargo === 'Adm') {
                window.location.href = '/dashboard-adm';
            }
        }

        else {
            alert('Nome de usuário ou senha incorretos. Por favor, tente novamente.');
        }
    }

return (
    <div className="container">
        <div className="Inputs">
            <h1 className="Title">Login</h1>

            <FloatLabel className="Input">
                <InputText 
                    id="usuario" 
                    value={usuario} 
                    onChange={(e) => setUsuario(e.target.value)}
                     
                />
                <label htmlFor="usuario">Nome de Usuário</label>
            </FloatLabel>

            <FloatLabel className="Input">
                <InputText 
                    id="Senha" 
                    value={senha} 
                    onChange={(e) => setSenha(e.target.value)}
                />
                <label htmlFor="Senha">Senha</label>
            </FloatLabel>   

            <Button label="Entrar" className="p-button-rounded p-button-success" onClick={handleLogin} />
            <Link to="/register" className="p-button p-button-link">Não tem uma conta? Cadastre-se</Link>
        </div>

    </div>
);
}

export default Login;
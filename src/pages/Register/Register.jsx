import React, { useState } from "react";
import { FloatLabel } from "primereact/floatlabel";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Link } from "react-router-dom";
import "./Register.css";
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

import SelectTurmaCompleto from "../../components/PickerClass";

function Register() {
    const [usuario, setUsuario] = useState('');
    const [senha, setSenha] = useState('');
    const [dataNascimento, setDataNascimento] = useState(null);
    const [anoSelecionado, setAnoSelecionado] = useState(null);

    function enviarMatricula() {

        if (!usuario || !senha || !dataNascimento || !anoSelecionado) {
            alert('Por favor, preencha todos os campos antes de enviar a matrícula.');
            return;
        }

        const dadosUsuario = {
            usuario: usuario,
            senha: senha,
            dataNascimento: dataNascimento,
            anoSelecionado: anoSelecionado,
            Cargo: 'Aluno'
        };

        localStorage.setItem('User', JSON.stringify(dadosUsuario));

        window.location.href = '/';

        alert('Aluno matriculado com sucesso!');
    }

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <div className="container">
                <div className="Inputs">
                    <h1 className="Title">Matricular Aluno</h1>

                    <FloatLabel className="Input">
                        <InputText 
                            id="usuario" 
                            value={usuario} 
                            onChange={(e) => setUsuario(e.target.value)}
                        />
                        <label htmlFor="usuario">Nome do Aluno</label>
                    </FloatLabel>

                    <FloatLabel className="Input">
                        <InputText 
                            id="Senha" 
                            value={senha} 
                            onChange={(e) => setSenha(e.target.value)}
                            type="password" // Dica extra: adicionei type="password" para esconder a senha
                        />
                        <label htmlFor="Senha">Senha</label>
                    </FloatLabel>  

                    <DatePicker 
                        label="Data de Nascimento" 
                        value={dataNascimento}
                        onChange={(novaData) => setDataNascimento(novaData)}
                        className="DataPicker"
                    /> 

                    <SelectTurmaCompleto anoSelecionado={anoSelecionado} setAnoSelecionado={setAnoSelecionado} className="pickerClass" />

                    <Button label="Cadastrar" className="p-button-rounded p-button-success" onClick={enviarMatricula} />
                    <Link to="/" className="p-button p-button-link">Já tem uma conta? Faça login</Link>
                </div>
            </div>
        </LocalizationProvider>
    );
}

export default Register;
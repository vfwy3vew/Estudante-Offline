import React from 'react';
import { Dropdown } from 'primereact/dropdown';

// 1. Recebendo as props que vêm do register.jsx, incluindo o className
function SelectTurmaCompleto({ anoSelecionado, setAnoSelecionado, className }) {
    // 2. Removemos o useState local, pois vamos usar o estado do componente pai (Register)

    const turmas = [
        { name: '1º Ano - Ensino Fundamental', code: '1EF' },
        { name: '2º Ano - Ensino Fundamental', code: '2EF' },
        { name: '3º Ano - Ensino Fundamental', code: '3EF' },
        { name: '4º Ano - Ensino Fundamental', code: '4EF' },
        { name: '5º Ano - Ensino Fundamental', code: '5EF' },
        { name: '6º Ano - Ensino Fundamental', code: '6EF' },
        { name: '7º Ano - Ensino Fundamental', code: '7EF' },
        { name: '8º Ano - Ensino Fundamental', code: '8EF' },
        { name: '9º Ano - Ensino Fundamental', code: '9EF' },
        { name: '1º Ano - Ensino Médio', code: '1EM' },
        { name: '2º Ano - Ensino Médio', code: '2EM' },
        { name: '3º Ano - Ensino Médio', code: '3EM' }
    ];

    return (
        // Adicionando o className dinâmico passado pelo pai
        <div className={`card flex justify-content-center ${className || ''}`}>
            <Dropdown 
                value={anoSelecionado} // Usando a prop do pai
                onChange={(e) => setAnoSelecionado(e.value)} // Atualizando o estado do pai
                options={turmas} 
                optionLabel="name" 
                placeholder="Selecione a Turma" 
                className="w-full md:w-20rem" 
            />
        </div>
    );
}

// 3. Exportação correta do componente
export default SelectTurmaCompleto;
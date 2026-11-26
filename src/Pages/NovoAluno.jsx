import { useState } from "react";
import { supabase } from "../supabaseClient";
import Paginalayout from "../Components/PaginaLayout";
import './NovoAluno.css'

function NovoAluno() {

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");

    function CadastrarAluno(e) {
        e.preventDefault();
        if (nome === "" || email === "") {
            alert("Por favor, preencha todos os campos.");
            return
        }
        alert("Formulário preenchido com sucesso!")
    }

    return (
        <Paginalayout>
            <div className="pagina-novo-aluno">
                <h1>Novo Aluno</h1>
                <form onSubmit={CadastrarAluno}>
                    <div className="campo-formulario">
                        <label>Nome completo</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />
                    </div>
                
                <div className="campo-formulario">
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Digite seu email"
                    />
                </div>
                <button type="submit">Cadastrar</button>
            </form>
        </div>
    </Paginalayout>
    )
}

export default NovoAluno

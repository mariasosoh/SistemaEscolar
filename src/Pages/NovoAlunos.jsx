import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import Paginalayout from "../Components/PaginaLayout";
import './NovoAluno.css'

async function NovoAluno() {
    const navegar = useNavigate();

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");

  async function CadastrarAluno(e) {
        e.preventDefault();
        if (nome === "" || email === "") {
            alert("Por favor, preencha todos os campos.");
            return
        }
        alert("Formulário preenchido com sucesso!")
    }
      const { data, error } = await supabase 
      .from('alunos')            
      .insert({                
        nome: nome,                
        email: email            
        })

      if (error) {            
        alert('Erro ao cadastrar aluno: ' + error.message)        
      } else {            
        alert('Aluno cadastrado com sucesso!')
        setNome('')            
        setEmail('')
      }

    return (
        <Paginalayout>
            <div>
                <h1>Novo Aluno</h1>
                    <button type="button" onClick={() => navegar('/alunos')}>Voltar</button>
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

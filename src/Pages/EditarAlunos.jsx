import { useState, useEffect } from "react"
import { useParams, useNavigate} from "react-router-dom"
import { supabase } from "../supabase"
import Paginalayout from "../Components/PaginaLayout"
import './EditarAlunos.css'

function EditarAluno() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")

    useEffect(() => {
        async function buscarAluno() {
            const { data, error } = await supabase
                .from('alunos')
                .select('*')
                .eq('id', id)
                .single()
            
            if (error) {
                alert('Erro ao buscar aluno: ' + error.message)
            } else {
                setNome(data.nome)
                setEmail(data.email)
            }
        }
        buscarAluno()
}, [id])

async function atualizarAluno(e) {
    e.preventDefault()
    if (nome === "" || email === "") {
        alert("Por favor, preencha todos os campos.")
        return
    }

    const { data, error } = await supabase
        .from('alunos')
        .update({ nome: nome, email: email })
        .eq('id', id)

    if (error) {
        alert('Erro ao atualizar aluno: ' + error.message)
    } else {
        alert('Aluno atualizado com sucesso!')
        navigate('/alunos')
    }
}

return (
    <Paginalayout>
        <div className="pagina-novo-aluno">
            <h2>Editar Aluno</h2>
            <form onSubmit={atualizarAluno}>
                <div className="form-group">
                    <label htmlFor="nome">Nome:</label>
                    <input
                        type="text"
                        id="nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <button type="submit">Atualizar Aluno</button>
            </form>
        </div>
    </Paginalayout>
)

}

export default EditarAlunos
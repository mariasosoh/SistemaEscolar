import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from './supabaseClient'
import './Alunos.css'

function Alunos() {
    const [alunos, setAlunos] = useState([])
    const [carregando, setCarregando] = useState(true)

    const navegar = useNavigate()
    async function NovoAlunoPage() {
        navegar('/NovoAluno')
    }
    
    useEffect(() => {
        async function buscarAlunos() {
            const { data, error } = await supabase
                .from('alunos')
                .select('*')
                .order('nome', { ascending: true })

            if (error) {
                alert('Erro ao buscar alunos:' + error.message)
            } else {
                setAlunos(data)
            }

            setCarregando(false)
        }

        buscarAlunos()
    }, [])

    async function ExcluirAluno(id) {
        const confirmar = window.confirm('Tem certeza que deseja excluir este aluno?')
            if (!confirmar) {
                alert ("Confirmar")
                return
            }
        const { error } = await supabase
            .from('alunos')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir aluno: ' + error.message)
        } else {
            alert('Aluno excluído com sucesso!')
            setAlunos (alunos.filter(aluno => aluno.id !== id))
        }
    }

    return (
        <table>
            <tbody>
                {carregando ? (
                    <tr>
                        <td colSpan="3">Carregando alunos...</td>
                    </tr>
                ) : alunos.length === 0 ? (
                    <tr>
                        <td colSpan="3">Nenhum aluno cadastrado.</td>
                    </tr>
                ) : (
                    alunos.map((aluno) => (
                        <tr key={aluno.id}>
                            <td>{aluno.nome}</td>
                            <td>{aluno.email}</td>
                            <td>
                                <button className="botao-acao botao-editar"> Editar </button>

                                <button className="botao-acao botao-excluir">
                                    Excluir
                                </button>
                                <button onClick={Voltar}>
                                function Voltar() {
                                    navegar(`/Alunos/`)
                                }/</button>

                                <button onClick={ () => ExcluirAluno (aluno.id)}></button>
                            </td>
                        </tr>         
                    ))
                )}
            </tbody>
        </table>
    )
}

export default Alunos
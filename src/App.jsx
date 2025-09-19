import { useEffect, useState } from "react";

function App() {

  const[listaOrcamentos,setListaOrcamentos] = useState([])
  const[descricao,setDescricao] = useState('')
  const[quantidade,setQuantidade] = useState('')
  const[valorUnitario,setValorUnitario] = useState('')

  useEffect(()=>{
  setListaOrcamentos(JSON.parse(
    localStorage.getItem("LISTA_ORCAMENTOS")))

  },[])
  
  useEffect(()=>{
    localStorage.setItem("LISTA_ORCAMENTOS", JSON.stringify(listaOrcamentos))
  },[listaOrcamentos])    


  const adicionarTarefa = () => {

    if(descricao.trim() === ''){
      return;
    }
    const novaTarefa = {
      id :  Date.now(),
      nome : descricao,
      quantidade: quantidade,
      valorUnitario: valorUnitario,
      completada : false
    }

    setListaOrcamentos([...listaOrcamentos,novaTarefa])
    localStorage.setItem("LISTA_ORCAMENTOS", JSON.stringify([...listaOrcamentos]))
    listaOrcamentos.push(descricao)
    setDescricao('')

  }

  const excluirTarefa = (id) => {
    setListaOrcamentos(listaOrcamentos.filter((task) => task.id !== id));
        localStorage.setItem("LISTA_ORCAMENTOS", JSON.stringify([...listaOrcamentos]))

  }

  const alterarSituacao = (id) => {
    setListaOrcamentos(
      listaOrcamentos.map((task) => {
        return task.id == id ? { ...task, completada: !task.completada } : task
      })
    );
        localStorage.setItem("LISTA_ORCAMENTOS", JSON.stringify([...listaOrcamentos]))
  }
  
  
   return (
    <div className="todo-container">
      <h2>Orçamento</h2>

      <div className="input-container">
        <input
          type="text"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Descrição"
        />

              <input
          type="text"
          value={quantidade}
          onChange={(e) => setQuantidade(e.target.value)}
          placeholder="Valor"
        />
     
     <div className="toda-quantidade">
             <input
          type="text"
          value={valorUnitario}
          onChange={(e) => setValorUnitario(e.target.value)}
          placeholder="Quantidade"
        />

     </div>
        <button onClick={adicionarTarefa}>+</button>
      </div>

      <ul>

         {
         listaOrcamentos.map((task) =>(
          <li key={task.id}
          style={{
            textDecoration: task.completada ? 'line-through' : 'none',
            color: task.completada ? 'gray' : 'black'
          }}>
          {task.nome}
          <div>
            <button onClick={()=> alterarSituacao(task.id)} className="complete-btn" >✔</button>
            <button disabled={task.completada} onClick={()=> excluirTarefa(task.id)} className="delete-btn" >❌</button>
          </div>
          </li>
         ))}
      </ul>
    </div>
  );
}

export default App
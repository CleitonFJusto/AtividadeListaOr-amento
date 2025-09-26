import React, { useState } from "react";

function Orcamento() {
  const [descricao, setDescricao] = useState("");
  const [quantidade, setQuantidade] = useState(0);
  const [valorUnitario, setValorUnitario] = useState(0);
  const [itens, setItens] = useState([]);

  // Adicionar novo item
  const adicionarItem = () => {
    if (!descricao || quantidade <= 0 || valorUnitario <= 0) {
      alert("Preencha todos os campos corretamente!");
      return;
    }

    const novoItem = {
      descricao,
      quantidade: Number(quantidade),
      valorUnitario: Number(valorUnitario),
      total: Number(quantidade) * Number(valorUnitario),
    };

    setItens([...itens, novoItem]);

    // Resetar os campos
    setDescricao("");
    setQuantidade(0);
    setValorUnitario(0);
  };

  // Remover item
  const removerItem = (index) => {
    const novaLista = itens.filter((_, i) => i !== index);
    setItens(novaLista);
  };

  // Calcular total geral
  const totalGeral = itens.reduce((acc, item) => acc + item.total, 0);

  return (
    <div style={{ maxWidth: "700px", margin: "20px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "10px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
      <h2 style={{ textAlign: "center" }}>Orçamento</h2>

      {/* Inputs */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <input
          type="number"
          placeholder="Qtd"
          value={quantidade}
          onChange={(e) => setQuantidade(e.target.value)}
        />
        <input
          type="number"
          placeholder="Valor Unitário"
          value={valorUnitario}
          onChange={(e) => setValorUnitario(e.target.value)}
        />
        <button onClick={adicionarItem} style={{ background: "green", color: "#fff", padding: "5px 10px", borderRadius: "5px" }}>+</button>
      </div>

      {/* Tabela */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f2f2f2" }}>
            <th>Descrição</th>
            <th>Qtd</th>
            <th>Unitário</th>
            <th>Total</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {itens.map((item, index) => (
            <tr key={index} style={{ textAlign: "center" }}>
              <td>{item.descricao}</td>
              <td>{item.quantidade}</td>
              <td>R$ {item.valorUnitario.toFixed(2)}</td>
              <td>R$ {item.total.toFixed(2)}</td>
              <td>
                <button
                  onClick={() => removerItem(index)}
                  style={{ background: "red", color: "white", borderRadius: "5px", padding: "3px 7px" }}
                >
                  X
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Total Geral */}
      <div style={{ marginTop: "15px", background: "#d4fcd4", padding: "10px", borderRadius: "5px", fontWeight: "bold" }}>
        Total Geral: R$ {totalGeral.toFixed(2)}
      </div>
    </div>
  );
}

export default Orcamento;

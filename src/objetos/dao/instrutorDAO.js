export default class InstrutorDAO {
  constructor() {
    this.storageKey = "instrutores";
  }

  async carregarLista() {
    return true;
  }

  listar() {
    return [];
  }

  async listarTodos(filtroEspecialidade = "") {
    try {
      const data = JSON.parse(localStorage.getItem(this.storageKey) || "[]");

      let resultado = data.map((item) => ({
        id: item.id,
        nome: item.nome,
        email: item.email,
        cpf: item.cpf,
        especialidade: item.especialidade,
        telefones: item.telefones || [],
        endereco: item.endereco || null,
      }));

      if (filtroEspecialidade) {
        resultado = resultado.filter((instrutor) =>
          instrutor.especialidade
            .toLowerCase()
            .includes(filtroEspecialidade.toLowerCase())
        );
      }

      return resultado.sort((a, b) => a.nome.localeCompare(b.nome));
    } catch (error) {
      console.error("Erro ao listar instrutores:", error);
      throw error;
    }
  }

  async buscarPorId(id) {
    try {
      const data = JSON.parse(localStorage.getItem(this.storageKey) || "[]");
      const instrutor = data.find((item) => item.id === id);

      if (!instrutor) return null;

      return {
        id: instrutor.id,
        nome: instrutor.nome,
        email: instrutor.email,
        cpf: instrutor.cpf,
        especialidade: instrutor.especialidade,
        telefones: instrutor.telefones || [],
        endereco: instrutor.endereco || null,
      };
    } catch (error) {
      console.error("Erro ao buscar instrutor:", error);
      throw error;
    }
  }

  async salvar(instrutor) {
    try {
      const data = JSON.parse(localStorage.getItem(this.storageKey) || "[]");

      const telefone = instrutor.getTelefones?.()?.[0];
      const endereco = instrutor.getEndereco?.();

      const novoInstrutor = {
        id: Date.now().toString(),
        nome: instrutor.getNome(),
        email: instrutor.getEmail(),
        cpf: instrutor.getCPF(),
        especialidade: instrutor.getEspecialidade(),
        telefones: telefone
          ? [
              {
                ddd: telefone.getDdd?.() || "",
                numero: telefone.getNumero?.() || "",
              },
            ]
          : [],
        endereco: endereco
          ? {
              cep: endereco.getCep?.() || "",
              logradouro: endereco.getLogradouro?.() || "",
              bairro: endereco.getBairro?.() || "",
              cidade: endereco.getCidade?.() || "",
              uf: endereco.getUf?.() || "",
              regiao: endereco.getRegiao?.() || "",
            }
          : null,
      };

      data.push(novoInstrutor);
      localStorage.setItem(this.storageKey, JSON.stringify(data));

      return novoInstrutor;
    } catch (error) {
      console.error("Erro ao salvar instrutor:", error);
      throw error;
    }
  }

  async atualizar(id, instrutor) {
    try {
      const data = JSON.parse(localStorage.getItem(this.storageKey) || "[]");

      const indice = data.findIndex((item) => item.id === id);

      if (indice === -1) {
        throw new Error("Instrutor não encontrado");
      }

      const telefone = instrutor.getTelefones?.()?.[0];
      const endereco = instrutor.getEndereco?.();

      data[indice] = {
        id,
        nome: instrutor.getNome(),
        email: instrutor.getEmail(),
        cpf: instrutor.getCPF(),
        especialidade: instrutor.getEspecialidade(),
        telefones: telefone
          ? [
              {
                ddd: telefone.getDdd?.() || "",
                numero: telefone.getNumero?.() || "",
              },
            ]
          : [],
        endereco: endereco
          ? {
              cep: endereco.getCep?.() || "",
              logradouro: endereco.getLogradouro?.() || "",
              bairro: endereco.getBairro?.() || "",
              cidade: endereco.getCidade?.() || "",
              uf: endereco.getUf?.() || "",
              regiao: endereco.getRegiao?.() || "",
            }
          : null,
      };

      localStorage.setItem(this.storageKey, JSON.stringify(data));

      return data[indice];
    } catch (error) {
      console.error("Erro ao atualizar instrutor:", error);
      throw error;
    }
  }

  excluir(id) {
    return this.excluirAsync(id);
  }

  async excluirAsync(id) {
    try {
      const data = JSON.parse(localStorage.getItem(this.storageKey) || "[]");
      const novosDados = data.filter((item) => item.id !== id);

      localStorage.setItem(this.storageKey, JSON.stringify(novosDados));

      return true;
    } catch (error) {
      console.error("Erro ao excluir instrutor:", error);
      throw error;
    }
  }
}

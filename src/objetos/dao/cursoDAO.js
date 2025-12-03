import InstrutorDAO from "./instrutorDAO.js";

export default class CursoDAO {
  constructor() {
    this.storageKey = "cursos";
    this.instrutorDAO = new InstrutorDAO();
  }

  async listarTodos(filtroOnline = null) {
    try {
      const data = JSON.parse(localStorage.getItem(this.storageKey) || "[]");

      let resultado = data.map((item) => {
        const instrutor = item.instrutorId
          ? this._obterInstrutorSync(item.instrutorId)
          : null;

        return {
          id: item.id,
          titulo: item.titulo,
          descricao: item.descricao,
          cargaHoraria: item.cargaHoraria,
          online: item.online,
          instrutorId: item.instrutorId,
          instrutor,
        };
      });

      if (filtroOnline !== null && filtroOnline !== "") {
        resultado = resultado.filter((curso) => curso.online === filtroOnline);
      }

      return resultado.sort((a, b) => a.titulo.localeCompare(b.titulo));
    } catch (error) {
      console.error("Erro ao listar cursos:", error);
      throw error;
    }
  }

  async buscarPorId(id) {
    try {
      const data = JSON.parse(localStorage.getItem(this.storageKey) || "[]");
      const curso = data.find((item) => item.id === id);

      if (!curso) return null;

      const instrutor = curso.instrutorId
        ? this._obterInstrutorSync(curso.instrutorId)
        : null;

      return {
        id: curso.id,
        titulo: curso.titulo,
        descricao: curso.descricao,
        cargaHoraria: curso.cargaHoraria,
        online: curso.online,
        instrutorId: curso.instrutorId,
        instrutor,
      };
    } catch (error) {
      console.error("Erro ao buscar curso:", error);
      throw error;
    }
  }

  async salvar(curso) {
    try {
      const data = JSON.parse(localStorage.getItem(this.storageKey) || "[]");

      const novoCurso = {
        id: Date.now().toString(),
        titulo: curso.getTitulo(),
        descricao: curso.getDescricao() || null,
        cargaHoraria: curso.getCargaHoraria(),
        online: curso.getOnline() || false,
        instrutorId: curso.getInstrutorId() || null,
      };

      data.push(novoCurso);
      localStorage.setItem(this.storageKey, JSON.stringify(data));

      return novoCurso;
    } catch (error) {
      console.error("Erro ao salvar curso:", error);
      throw error;
    }
  }

  async atualizar(id, curso) {
    try {
      const data = JSON.parse(localStorage.getItem(this.storageKey) || "[]");

      const indice = data.findIndex((item) => item.id === id);

      if (indice === -1) {
        throw new Error("Curso não encontrado");
      }

      data[indice] = {
        id,
        titulo: curso.getTitulo(),
        descricao: curso.getDescricao() || null,
        cargaHoraria: curso.getCargaHoraria(),
        online: curso.getOnline() || false,
        instrutorId: curso.getInstrutorId() || null,
      };

      localStorage.setItem(this.storageKey, JSON.stringify(data));

      return data[indice];
    } catch (error) {
      console.error("Erro ao atualizar curso:", error);
      throw error;
    }
  }

  async excluir(id) {
    try {
      const data = JSON.parse(localStorage.getItem(this.storageKey) || "[]");
      const novosDados = data.filter((item) => item.id !== id);

      localStorage.setItem(this.storageKey, JSON.stringify(novosDados));

      return true;
    } catch (error) {
      console.error("Erro ao excluir curso:", error);
      throw error;
    }
  }

  _obterInstrutorSync(instrutorId) {
    try {
      const instrutores = JSON.parse(
        localStorage.getItem("instrutores") || "[]"
      );
      const instrutor = instrutores.find((item) => item.id === instrutorId);

      if (!instrutor) return null;

      return {
        id: instrutor.id,
        nome: instrutor.nome,
        especialidade: instrutor.especialidade,
      };
    } catch (error) {
      return null;
    }
  }
}

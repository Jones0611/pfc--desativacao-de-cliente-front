import { api } from "../utils/config";

export const ClientesService = {
  lista: () => api.get("/customers"),
  listaOrdenada: () => api.get("/customers/list/todos"),
  add: (data) => api.post("/customers", data),
  editar: (id, data) => api.patch(`/customers/${id}`, data),
  excluir: (id) => api.delete(`/customers/${id}`),
  getById: (id) => api.get(`/customers/${id}`),
  getByName: (nome) =>
    api.get("/customers/search", {
      params: { nome },
    }),

  desativar: (id) => api.patch(`/customers/${id}/desativar`),
  ativar: (id) => api.patch(`/customers/${id}/ativar`),
};

export const CepService = {
  buscar: (cep) => api.get(`/cep/${cep}`),
};

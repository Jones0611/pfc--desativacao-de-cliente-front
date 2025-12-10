import { api } from "../utils/config";

export const ClientesService = {
  lista: () => api.get("/customers"),

  add: (data) => api.post("/customers", data),

  editar: (id, data) => api.patch(`/customers/${id}`, data),
  // usar PUT se for atualização completa:
  // editar: (id, data) => api.put(`/customers/${id}`, data),

  excluir: (id) => api.delete(`/customers/${id}`),

  getById: (id) => api.get(`/customers/${id}`),

  getByName: (nome) =>
    api.get("/customers/search", {
      params: { nome },
    }),
};

export const CepService = {
  buscar: (cep) => api.get(`/cep/${cep}`),
};

//Classe Concreta para Serviços de Produto

import { User } from "../types/User";
import { ApiService } from "./ApiService";
import { BASE_URL } from "../../config/api";

export default class UserService extends ApiService<User> {
  //Construtor
  constructor() {
    super(`${BASE_URL}/login`);
  }

  async getAll(email?: string, senha?: string): Promise<User[]> {
    const response = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        senha,
      }),
    });
    const json = await response.json();
    return json;
  }

  //Implementação dos métodos abstratos
  async getById(id: number): Promise<User> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: "GET",
      headers: this.headers,
    });
    return response.json();
  }

  async create(data: User): Promise<User> {
    const response = await fetch(`${BASE_URL}/cadastro`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nome: data.nome,
        email: data.email,
        senha: data.senha,
      }),
    });
    const json = await response.json();
    return json;
  }

  async update(id: number, data: Partial<User>): Promise<User> {
    const response = await fetch(`${this.baseUrl}${id}`, {
      method: "PUT",
      headers: this.headers,
      body: JSON.stringify(data),
    });
    return response.json();
  }

  async delete(id: number): Promise<void> {
    await fetch(`${this.baseUrl}/${id}`, {
      method: "DELETE",
      headers: this.headers,
    });
  }
}

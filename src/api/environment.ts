import instance from "./axios";
import { Environment } from "../models/environment";

export const createEnvironment = async (env: Environment) =>
  instance.post("/environments", env).then((res) => res.data);

export const getEnvironmentsByUserId = async (userId: string) =>
  instance.get(`/environments/user/${userId}`).then((res) => res.data);

export const getEnvironmentById = async (id: string) =>
  instance.get(`/environments/${id}`).then((res) => res.data);

export const updateEnvironmentById = async (env: Environment) =>
  instance.put(`/environments/${env.id}`, env).then((res) => res.data);

export const deleteEnvironmentById = async (id: string) =>
  instance.delete(`/environments/${id}`).then((res) => res.data);

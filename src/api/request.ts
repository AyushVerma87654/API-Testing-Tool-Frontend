import instance from "./axios";
import { Request } from "../models/request";
import axios from "axios";

export const createRequest = async (request: Request) =>
  instance.post("/request", request).then((res) => res.data);

export const getRequestsByCollection = async (collectionId: string) =>
  instance.get(`/requests/collection/${collectionId}`).then((res) => res.data);

export const getRequestById = async (id: string) =>
  instance.get(`/requests/${id}`).then((res) => res.data);

export const updateRequest = async (request: Request) =>
  instance.put(`/requests/${request.id}`, request).then((res) => res.data);

export const deleteRequest = async (id: string) =>
  instance.delete(`/requests/${id}`).then((res) => res.data);

export const executeRequest = async (request: Request) =>
  await axios({
    url: request.url,
    method: request.method,
    headers: request.headers,
    data:
      request.method === "POST" || request.method === "PUT"
        ? request.body
        : undefined,
  });

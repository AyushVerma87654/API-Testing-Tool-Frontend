import instance from "./axios";
import { Collection } from "../models/collection";

export const addCollection = async (collection: Collection) =>
  instance.post("/collections", collection).then((res) => res.data);

export const fetchCollections = async (userId: string) =>
  instance.get(`/collections/user/${userId}`).then((res) => res.data);

export const fetchCollectionById = async (id: string) =>
  instance.get(`/collections/${id}`).then((res) => res.data);

export const editCollection = async (collection: Collection) =>
  instance
    .put(`/collections/${collection.id}`, collection)
    .then((res) => res.data);

export const deleteCollectionById = async (id: string) =>
  instance.delete(`/collections/${id}`).then((res) => res.data);

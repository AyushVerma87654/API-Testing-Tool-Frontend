import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Collection, Collections } from "../../models/collection";

export type CollectionState = {
  collections: Collections;
  selectedCollectionId: string;
  loading: boolean;
  message: string;
};

const initialState: CollectionState = {
  collections: {},
  selectedCollectionId: "",
  loading: false,
  message: "",
};

const collectionSlice = createSlice({
  name: "collection",
  initialState,
  reducers: {
    addCollectionInitiated,
    addCollectionCompleted,
    addCollectionError,
    editCollectionByIdInitiated,
    editCollectionByIdCompleted,
    editCollectionByIdError,
    deleteCollectionByIdInitiated,
    deleteCollectionByIdCompleted,
    deleteCollectionByIdError,
    fetchCollectionsInitiated,
    fetchCollectionsCompleted,
    fetchCollectionsError,
    fetchCollectionByIdInitiated,
    fetchCollectionByIdCompleted,
    fetchCollectionByIdError,
    setSelectedCollectionId,
  },
});

const { actions, reducer: collectionReducer } = collectionSlice;

export const {
  addCollectionInitiated: addCollectionInitiatedAction,
  addCollectionCompleted: addCollectionCompletedAction,
  addCollectionError: addCollectionErrorAction,
  editCollectionByIdInitiated: editCollectionByIdInitiatedAction,
  editCollectionByIdCompleted: editCollectionByIdCompletedAction,
  editCollectionByIdError: editCollectionByIdErrorAction,
  deleteCollectionByIdInitiated: deleteCollectionByIdInitiatedAction,
  deleteCollectionByIdCompleted: deleteCollectionByIdCompletedAction,
  deleteCollectionByIdError: deleteCollectionByIdErrorAction,
  fetchCollectionsInitiated: fetchCollectionsInitiatedAction,
  fetchCollectionsCompleted: fetchCollectionsCompletedAction,
  fetchCollectionsError: fetchCollectionsErrorAction,
  fetchCollectionByIdInitiated: fetchCollectionByIdInitiatedAction,
  fetchCollectionByIdCompleted: fetchCollectionByIdCompletedAction,
  fetchCollectionByIdError: fetchCollectionByIdErrorAction,
  setSelectedCollectionId: setSelectedCollectionIdAction,
} = actions;

export default collectionReducer;

// Reducers
function addCollectionInitiated(
  state: CollectionState,
  _action: PayloadAction<{ collection: Collection }>
) {
  state.loading = true;
}

function addCollectionCompleted(
  state: CollectionState,
  action: PayloadAction<{ collection: Collection }>
) {
  state.loading = false;
  state.collections[action.payload.collection.id] = action.payload.collection;
}

function addCollectionError(
  state: CollectionState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function editCollectionByIdInitiated(
  state: CollectionState,
  _action: PayloadAction<{ collection: Collection }>
) {
  state.loading = true;
}

function editCollectionByIdCompleted(
  state: CollectionState,
  action: PayloadAction<{ collection: Collection }>
) {
  state.loading = false;
  state.collections[action.payload.collection.id] = action.payload.collection;
}

function editCollectionByIdError(
  state: CollectionState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function deleteCollectionByIdInitiated(
  state: CollectionState,
  _action: PayloadAction<string>
) {
  console.log("delete action in slice");
  state.loading = true;
}

function deleteCollectionByIdCompleted(
  state: CollectionState,
  action: PayloadAction<{ id: string }>
) {
  state.loading = false;
  delete state.collections[action.payload.id];
}

function deleteCollectionByIdError(
  state: CollectionState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function fetchCollectionsInitiated(
  state: CollectionState,
  _action: PayloadAction<string>
) {
  state.loading = true;
}

function fetchCollectionsCompleted(
  state: CollectionState,
  action: PayloadAction<{ collections: Collection[] }>
) {
  state.loading = false;
  action.payload.collections.forEach((c) => {
    state.collections[c.id] = c;
  });
}

function fetchCollectionsError(
  state: CollectionState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function fetchCollectionByIdInitiated(
  state: CollectionState,
  action: PayloadAction<string>
) {
  state.selectedCollectionId = action.payload;
  state.loading = true;
}

function fetchCollectionByIdCompleted(
  state: CollectionState,
  action: PayloadAction<{ collection: Collection }>
) {
  state.collections[action.payload.collection.id] = action.payload.collection;
  state.loading = false;
}

function fetchCollectionByIdError(
  state: CollectionState,
  action: PayloadAction<{ error: string }>
) {
  state.message = action.payload.error;
  state.loading = false;
}

function setSelectedCollectionId(
  state: CollectionState,
  action: PayloadAction<string>
) {
  state.selectedCollectionId = action.payload;
  state.loading = true;
}

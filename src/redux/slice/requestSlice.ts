import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Requests, Request, RequestMap } from "../../models/request";

export type RequestState = {
  requests: Requests;
  selectedRequestId: string;
  response: any;
  loading: boolean;
  message: string;
};

const initialState: RequestState = {
  requests: {},
  selectedRequestId: "",
  response: "",
  loading: false,
  message: "",
};

const requestSlice = createSlice({
  name: "request",
  initialState,
  reducers: {
    addRequestInitiated,
    addRequestCompleted,
    addRequestError,
    editRequestByIdInitiated,
    editRequestByIdCompleted,
    editRequestByIdError,
    deleteRequestByIdInitiated,
    deleteRequestByIdCompleted,
    deleteRequestByIdError,
    fetchRequestsByCollectionIdInitiated,
    fetchRequestsByCollectionIdCompleted,
    fetchRequestsByCollectionIdError,
    fetchRequestByIdInitiated,
    fetchRequestByIdCompleted,
    fetchRequestByIdError,
    setSelectedRequestId,
    executeRequestInitiated,
    executeRequestCompleted,
    executeRequestError,
    fetchRequestsByUserIdInitiated,
    fetchRequestsByUserIdCompleted,
    fetchRequestsByUserIdError,
  },
});

const { actions, reducer: requestReducer } = requestSlice;

export const {
  addRequestInitiated: addRequestInitiatedAction,
  addRequestCompleted: addRequestCompletedAction,
  addRequestError: addRequestErrorAction,
  editRequestByIdInitiated: editRequestByIdInitiatedAction,
  editRequestByIdCompleted: editRequestByIdCompletedAction,
  editRequestByIdError: editRequestByIdErrorAction,
  deleteRequestByIdInitiated: deleteRequestByIdInitiatedAction,
  deleteRequestByIdCompleted: deleteRequestByIdCompletedAction,
  deleteRequestByIdError: deleteRequestByIdErrorAction,
  fetchRequestsByCollectionIdInitiated:
    fetchRequestsByCollectionIdInitiatedAction,
  fetchRequestsByCollectionIdCompleted:
    fetchRequestsByCollectionIdCompletedAction,
  fetchRequestsByCollectionIdError: fetchRequestsByCollectionIdErrorAction,
  fetchRequestByIdInitiated: fetchRequestByIdInitiatedAction,
  fetchRequestByIdCompleted: fetchRequestByIdCompletedAction,
  fetchRequestByIdError: fetchRequestByIdErrorAction,
  setSelectedRequestId: setSelectedRequestIdAction,
  executeRequestInitiated: executeRequestInitiatedAction,
  executeRequestCompleted: executeRequestCompletedAction,
  executeRequestError: executeRequestErrorAction,
  fetchRequestsByUserIdInitiated: fetchRequestsByUserIdInitiatedAction,
  fetchRequestsByUserIdCompleted: fetchRequestsByUserIdCompletedAction,
  fetchRequestsByUserIdError: fetchRequestsByUserIdErrorAction,
} = actions;

export default requestReducer;

// Reducers
function addRequestInitiated(
  state: RequestState,
  _action: PayloadAction<{ request: Request }>
) {
  state.loading = true;
}
function addRequestCompleted(
  state: RequestState,
  action: PayloadAction<{ request: Request }>
) {
  state.loading = false;
  state.requests[action.payload.request.id] = action.payload.request;
}
function addRequestError(
  state: RequestState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function editRequestByIdInitiated(
  state: RequestState,
  _action: PayloadAction<{ request: Request }>
) {
  state.loading = true;
}
function editRequestByIdCompleted(
  state: RequestState,
  action: PayloadAction<{ request: Request }>
) {
  state.loading = false;
  state.requests[action.payload.request.id] = action.payload.request;
}
function editRequestByIdError(
  state: RequestState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function deleteRequestByIdInitiated(
  state: RequestState,
  _action: PayloadAction<string>
) {
  state.loading = true;
}
function deleteRequestByIdCompleted(
  state: RequestState,
  action: PayloadAction<{ id: string }>
) {
  state.loading = false;
  delete state.requests[action.payload.id];
}
function deleteRequestByIdError(
  state: RequestState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function fetchRequestsByCollectionIdInitiated(
  state: RequestState,
  _action: PayloadAction<string>
) {
  state.loading = true;
}
function fetchRequestsByCollectionIdCompleted(
  state: RequestState,
  action: PayloadAction<{ requests: Request[] }>
) {
  state.loading = false;
  action.payload.requests.forEach((r) => {
    state.requests[r.id] = r;
  });
}
function fetchRequestsByCollectionIdError(
  state: RequestState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function fetchRequestByIdInitiated(
  state: RequestState,
  _action: PayloadAction<string>
) {
  state.loading = true;
}
function fetchRequestByIdCompleted(
  state: RequestState,
  action: PayloadAction<{ request: Request }>
) {
  state.loading = false;
  state.requests[action.payload.request.id] = action.payload.request;
  state.selectedRequestId = action.payload.request.id;
}
function fetchRequestByIdError(
  state: RequestState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function setSelectedRequestId(
  state: RequestState,
  action: PayloadAction<string>
) {
  state.selectedRequestId = action.payload;
  state.loading = true;
}

function executeRequestInitiated(
  state: RequestState,
  _action: PayloadAction<{ request: Request }>
) {
  state.loading = true;
}

function executeRequestCompleted(
  state: RequestState,
  action: PayloadAction<{ request: Request; response: any }>
) {
  state.loading = false;
  state.response = action.payload.response;
}

function executeRequestError(
  state: RequestState,
  action: PayloadAction<{ error: string }>
) {
  state.message = action.payload.error;
  state.loading = false;
}

function fetchRequestsByUserIdInitiated(
  state: RequestState,
  _action: PayloadAction<string>
) {
  state.loading = true;
}

function fetchRequestsByUserIdCompleted(
  state: RequestState,
  action: PayloadAction<{ requests: RequestMap }>
) {
  action.payload.requests.forEach((r) => {
    state.requests[r.id] = r;
  });
  state.loading = false;
}

function fetchRequestsByUserIdError(
  state: RequestState,
  action: PayloadAction<{ error: string }>
) {
  state.message = action.payload.error;
  state.loading = false;
}

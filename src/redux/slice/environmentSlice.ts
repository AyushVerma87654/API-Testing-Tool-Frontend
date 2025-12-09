import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Environments, Environment } from "../../models/environment";

export type EnvironmentState = {
  environments: Environments;
  selectedEnvironmentId: string;
  isEnvModalOpen: boolean;
  loading: boolean;
  message: string;
};

const initialState: EnvironmentState = {
  environments: {},
  selectedEnvironmentId: "",
  isEnvModalOpen: false,
  loading: false,
  message: "",
};

const environmentSlice = createSlice({
  name: "environment",
  initialState,
  reducers: {
    addEnvironmentInitiated,
    addEnvironmentCompleted,
    addEnvironmentError,
    editEnvironmentByIdInitiated,
    editEnvironmentByIdCompleted,
    editEnvironmentByIdError,
    deleteEnvironmentByIdInitiated,
    deleteEnvironmentByIdCompleted,
    deleteEnvironmentByIdError,
    fetchEnvironmentsByUserIdInitiated,
    fetchEnvironmentsByUserIdCompleted,
    fetchEnvironmentsByUserIdError,
    fetchEnvironmentByIdInitiated,
    fetchEnvironmentByIdCompleted,
    fetchEnvironmentByIdError,
    setSelectedEnvironmentId,
    openEnvModal,
    closeEnvModal,
  },
});

const { actions, reducer: environmentReducer } = environmentSlice;

export const {
  addEnvironmentInitiated: addEnvironmentInitiatedAction,
  addEnvironmentCompleted: addEnvironmentCompletedAction,
  addEnvironmentError: addEnvironmentErrorAction,
  editEnvironmentByIdInitiated: editEnvironmentByIdInitiatedAction,
  editEnvironmentByIdCompleted: editEnvironmentByIdCompletedAction,
  editEnvironmentByIdError: editEnvironmentByIdErrorAction,
  deleteEnvironmentByIdInitiated: deleteEnvironmentByIdInitiatedAction,
  deleteEnvironmentByIdCompleted: deleteEnvironmentByIdCompletedAction,
  deleteEnvironmentByIdError: deleteEnvironmentByIdErrorAction,
  fetchEnvironmentsByUserIdInitiated: fetchEnvironmentsByUserIdInitiatedAction,
  fetchEnvironmentsByUserIdCompleted: fetchEnvironmentsByUserIdCompletedAction,
  fetchEnvironmentsByUserIdError: fetchEnvironmentsByUserIdErrorAction,
  fetchEnvironmentByIdInitiated: fetchEnvironmentByIdInitiatedAction,
  fetchEnvironmentByIdCompleted: fetchEnvironmentByIdCompletedAction,
  fetchEnvironmentByIdError: fetchEnvironmentByIdErrorAction,
  setSelectedEnvironmentId: setSelectedEnvironmentIdAction,
  openEnvModal: openEnvModalAction,
  closeEnvModal: closeEnvModalAction,
} = actions;

export default environmentReducer;

// Reducers
function addEnvironmentInitiated(
  state: EnvironmentState,
  _action: PayloadAction<{ env: Environment }>
) {
  state.loading = true;
}
function addEnvironmentCompleted(
  state: EnvironmentState,
  action: PayloadAction<{ environment: Environment }>
) {
  state.loading = false;
  state.environments[action.payload.environment.id] =
    action.payload.environment;
}
function addEnvironmentError(
  state: EnvironmentState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function editEnvironmentByIdInitiated(
  state: EnvironmentState,
  _action: PayloadAction<{ env: Environment }>
) {
  state.loading = true;
}
function editEnvironmentByIdCompleted(
  state: EnvironmentState,
  action: PayloadAction<{ environment: Environment }>
) {
  state.loading = false;
  state.environments[action.payload.environment.id] =
    action.payload.environment;
}
function editEnvironmentByIdError(
  state: EnvironmentState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function deleteEnvironmentByIdInitiated(
  state: EnvironmentState,
  _action: PayloadAction<string>
) {
  state.loading = true;
}
function deleteEnvironmentByIdCompleted(
  state: EnvironmentState,
  action: PayloadAction<{ id: string }>
) {
  state.loading = false;
  delete state.environments[action.payload.id];
}

function deleteEnvironmentByIdError(
  state: EnvironmentState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function fetchEnvironmentsByUserIdInitiated(
  state: EnvironmentState,
  _action: PayloadAction<string>
) {
  state.loading = true;
}
function fetchEnvironmentsByUserIdCompleted(
  state: EnvironmentState,
  action: PayloadAction<{ environments: Environment[] }>
) {
  state.loading = false;
  action.payload.environments.forEach((e) => {
    state.environments[e.id] = e;
  });
}
function fetchEnvironmentsByUserIdError(
  state: EnvironmentState,
  action: PayloadAction<{ error: string }>
) {
  state.loading = false;
  state.message = action.payload.error;
}

function fetchEnvironmentByIdInitiated(
  state: EnvironmentState,
  action: PayloadAction<string>
) {
  state.loading = false;
  state.selectedEnvironmentId = action.payload;
  state.isEnvModalOpen = true;
}

function fetchEnvironmentByIdCompleted(
  state: EnvironmentState,
  action: PayloadAction<{ environment: Environment }>
) {
  state.loading = false;
  state.environments[action.payload.environment.id] =
    action.payload.environment;
}

function fetchEnvironmentByIdError(
  state: EnvironmentState,
  action: PayloadAction<{ error: string }>
) {
  state.message = action.payload.error;
  state.loading = false;
}

function setSelectedEnvironmentId(
  state: EnvironmentState,
  action: PayloadAction<string>
) {
  state.selectedEnvironmentId = action.payload;
  state.loading = true;
}

function openEnvModal(state: EnvironmentState) {
  state.isEnvModalOpen = true;
}

function closeEnvModal(state: EnvironmentState) {
  state.isEnvModalOpen = false;
}

import { PayloadAction } from "@reduxjs/toolkit";
import { call, put, takeEvery } from "redux-saga/effects";
import {
  addEnvironmentCompletedAction,
  addEnvironmentErrorAction,
  addEnvironmentInitiatedAction,
  editEnvironmentByIdCompletedAction,
  editEnvironmentByIdErrorAction,
  editEnvironmentByIdInitiatedAction,
  deleteEnvironmentByIdCompletedAction,
  deleteEnvironmentByIdErrorAction,
  deleteEnvironmentByIdInitiatedAction,
  fetchEnvironmentsByUserIdCompletedAction,
  fetchEnvironmentsByUserIdErrorAction,
  fetchEnvironmentsByUserIdInitiatedAction,
} from "../slice/environmentSlice";
import {
  createEnvironment,
  getEnvironmentsByUserId,
  updateEnvironmentById,
  deleteEnvironmentById,
} from "../../api/environment";
import { Environment } from "../../models/environment";
import { ResponsePayload } from "../../models/response";
import { getErrorMessage } from "../../utils/getErrorMessage";

function* addEnvironment(
  action: PayloadAction<{ env: Environment }>
): Generator {
  try {
    const response = (yield call(
      createEnvironment,
      action.payload.env
    )) as ResponsePayload<{ environment: Environment }>;
    yield put(addEnvironmentCompletedAction(response.responseDetails));
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(addEnvironmentErrorAction({ error }));
  }
}

function* editEnvironmentById(
  action: PayloadAction<{ env: Environment }>
): Generator {
  try {
    const response = (yield call(
      updateEnvironmentById,
      action.payload.env
    )) as ResponsePayload<{ environment: Environment }>;
    yield put(editEnvironmentByIdCompletedAction(response.responseDetails));
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(editEnvironmentByIdErrorAction({ error }));
  }
}

function* deleteEnvironmentByIdSaga(action: PayloadAction<string>): Generator {
  try {
    yield call(deleteEnvironmentById, action.payload);
    yield put(deleteEnvironmentByIdCompletedAction({ id: action.payload }));
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(deleteEnvironmentByIdErrorAction({ error }));
  }
}

function* fetchEnvironments(action: PayloadAction<string>): Generator {
  try {
    const response = (yield call(
      getEnvironmentsByUserId,
      action.payload
    )) as ResponsePayload<{ environments: Environment[] }>;
    yield put(
      fetchEnvironmentsByUserIdCompletedAction(response.responseDetails)
    );
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(fetchEnvironmentsByUserIdErrorAction({ error }));
  }
}

function* environmentSaga() {
  yield takeEvery(addEnvironmentInitiatedAction, addEnvironment);
  yield takeEvery(editEnvironmentByIdInitiatedAction, editEnvironmentById);
  yield takeEvery(
    deleteEnvironmentByIdInitiatedAction,
    deleteEnvironmentByIdSaga
  );
  yield takeEvery(fetchEnvironmentsByUserIdInitiatedAction, fetchEnvironments);
}

export default environmentSaga;

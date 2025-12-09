import { PayloadAction } from "@reduxjs/toolkit";
import { call, put, takeEvery } from "redux-saga/effects";

import {
  addRequestInitiatedAction,
  addRequestCompletedAction,
  addRequestErrorAction,
  editRequestByIdInitiatedAction,
  editRequestByIdCompletedAction,
  editRequestByIdErrorAction,
  deleteRequestByIdInitiatedAction,
  deleteRequestByIdCompletedAction,
  deleteRequestByIdErrorAction,
  fetchRequestsByCollectionIdInitiatedAction,
  fetchRequestsByCollectionIdCompletedAction,
  fetchRequestsByCollectionIdErrorAction,
  fetchRequestByIdInitiatedAction,
  fetchRequestByIdCompletedAction,
  fetchRequestByIdErrorAction,
  executeRequestInitiatedAction,
  executeRequestCompletedAction,
} from "../slice/requestSlice";

import {
  createRequest,
  getRequestsByCollection,
  getRequestById,
  updateRequest,
  deleteRequest,
  executeRequest,
} from "../../api/request";
import { Request, RequestMap } from "../../models/request";
import { ResponsePayload } from "../../models/response";
import { getErrorMessage } from "../../utils/getErrorMessage";

// Add Request
function* addRequest(action: PayloadAction<{ request: Request }>): Generator {
  try {
    const response = (yield call(
      createRequest,
      action.payload.request
    )) as ResponsePayload<{ request: Request }>;
    yield put(
      addRequestCompletedAction({ request: response.responseDetails.request })
    );
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(addRequestErrorAction({ error }));
  }
}

// Edit Request By Id
function* editRequestById(
  action: PayloadAction<{ request: Request }>
): Generator {
  try {
    const response = (yield call(
      updateRequest,
      action.payload.request
    )) as ResponsePayload<{ request: Request }>;
    yield put(
      editRequestByIdCompletedAction({
        request: response.responseDetails.request,
      })
    );
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(editRequestByIdErrorAction({ error }));
  }
}

// Delete Request By Id
function* deleteRequestById(action: PayloadAction<string>): Generator {
  try {
    yield call(deleteRequest, action.payload);
    yield put(deleteRequestByIdCompletedAction({ id: action.payload }));
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(deleteRequestByIdErrorAction({ error }));
  }
}

// Fetch Requests By Collection Id
function* fetchRequestsByCollectionId(
  action: PayloadAction<string>
): Generator {
  try {
    const response = (yield call(
      getRequestsByCollection,
      action.payload
    )) as ResponsePayload<{ requests: RequestMap }>;

    yield put(
      fetchRequestsByCollectionIdCompletedAction({
        requests: response.responseDetails.requests,
      })
    );
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(fetchRequestsByCollectionIdErrorAction({ error }));
  }
}

// Fetch Request By Id
function* fetchRequestById(action: PayloadAction<string>): Generator {
  try {
    const response = (yield call(
      getRequestById,
      action.payload
    )) as ResponsePayload<{ request: Request }>;

    yield put(
      fetchRequestByIdCompletedAction({
        request: response.responseDetails.request,
      })
    );
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(fetchRequestByIdErrorAction({ error }));
  }
}

function* requestExecution(
  action: PayloadAction<{ request: Request }>
): Generator {
  try {
    let request = action.payload.request;
    let executionResponse: any;
    try {
      executionResponse = ((yield call(executeRequest, request)) as any).data;
    } catch (error) {
      executionResponse = getErrorMessage(error);
    }
    yield put(
      executeRequestCompletedAction({
        request,
        response: executionResponse,
      })
    );
    request = { ...request, response: executionResponse };
    let response;
    if (!request.id) {
      response = (yield call(createRequest, request)) as ResponsePayload<{
        request: Request;
      }>;
      yield put(
        addRequestCompletedAction({ request: response.responseDetails.request })
      );
    } else {
      const response = (yield call(updateRequest, request)) as ResponsePayload<{
        request: Request;
      }>;
      yield put(
        editRequestByIdCompletedAction({
          request: response.responseDetails.request,
        })
      );
    }
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(fetchRequestByIdErrorAction({ error }));
  }
}

function* requestSaga() {
  yield takeEvery(addRequestInitiatedAction, addRequest);
  yield takeEvery(editRequestByIdInitiatedAction, editRequestById);
  yield takeEvery(deleteRequestByIdInitiatedAction, deleteRequestById);
  yield takeEvery(
    fetchRequestsByCollectionIdInitiatedAction,
    fetchRequestsByCollectionId
  );
  yield takeEvery(fetchRequestByIdInitiatedAction, fetchRequestById);
  yield takeEvery(executeRequestInitiatedAction, requestExecution);
}

export default requestSaga;

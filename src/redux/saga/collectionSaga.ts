import { PayloadAction } from "@reduxjs/toolkit";
import { call, put, takeEvery } from "redux-saga/effects";
import {
  addCollectionInitiatedAction,
  addCollectionCompletedAction,
  addCollectionErrorAction,
  editCollectionByIdInitiatedAction,
  editCollectionByIdCompletedAction,
  editCollectionByIdErrorAction,
  deleteCollectionByIdInitiatedAction,
  deleteCollectionByIdCompletedAction,
  deleteCollectionByIdErrorAction,
  fetchCollectionsInitiatedAction,
  fetchCollectionsCompletedAction,
  fetchCollectionsErrorAction,
  fetchCollectionByIdInitiatedAction,
  fetchCollectionByIdCompletedAction,
} from "../slice/collectionSlice";
import { Collection } from "../../models/collection";
import {
  addCollection,
  editCollection,
  deleteCollectionById,
  fetchCollections,
  fetchCollectionById,
} from "../../api/collection";
import { ResponsePayload } from "../../models/response";
import { getErrorMessage } from "../../utils/getErrorMessage";
import { fetchRequestsByUserIdCompletedAction } from "../slice/requestSlice";
import { RequestMap } from "../../models/request";

function* addCollectionSaga(action: PayloadAction<{ collection: Collection }>) {
  try {
    const response: ResponsePayload<{ collection: Collection }> = yield call(
      addCollection,
      action.payload.collection
    );
    yield put(
      addCollectionCompletedAction({
        collection: response.responseDetails.collection,
      })
    );
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(addCollectionErrorAction({ error }));
  }
}

function* editCollectionByIdSaga(
  action: PayloadAction<{ collection: Collection }>
) {
  try {
    const response: ResponsePayload<{ collection: Collection }> = yield call(
      editCollection,
      action.payload.collection
    );
    yield put(
      editCollectionByIdCompletedAction({
        collection: response.responseDetails.collection,
      })
    );
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(editCollectionByIdErrorAction({ error }));
  }
}

function* deleteCollectionByIdSaga(action: PayloadAction<string>) {
  try {
    yield call(deleteCollectionById, action.payload);
    yield put(deleteCollectionByIdCompletedAction({ id: action.payload }));
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(deleteCollectionByIdErrorAction({ error }));
  }
}

// function* fetchCollectionsSaga(action: PayloadAction<string>) {
//   try {
//     const response: ResponsePayload<{ collections: Collection[] }> = yield call(
//       fetchCollections,
//       action.payload
//     );
//     yield put(
//       fetchCollectionsCompletedAction({
//         collections: response.responseDetails.collections,
//       })
//     );
//   } catch (err: any) {
//     const error = getErrorMessage(err);
//     yield put(fetchCollectionsErrorAction({ error }));
//   }
// }

function* fetchCollectionsSaga(action: PayloadAction<string>) {
  try {
    const userId = action.payload;

    // 1. Fetch collections WITH embedded requests
    const response: ResponsePayload<{ collections: any[] }> = yield call(
      fetchCollections,
      userId
    );

    const collectionsWithRequests = response.responseDetails.collections;

    // 2. Extract all requests into ONE array
    const allRequests: RequestMap = collectionsWithRequests.flatMap(
      (col) => col.requests
    );

    // 3. Clean collections (remove embedded requests)
    const cleanedCollections = collectionsWithRequests.map((col) => {
      const { requests, ...rest } = col;
      return rest;
    });

    // 4. Save collections → collectionSlice
    yield put(
      fetchCollectionsCompletedAction({
        collections: cleanedCollections,
      })
    );

    // 5. Save requests → requestSlice
    yield put(
      fetchRequestsByUserIdCompletedAction({
        requests: allRequests,
      })
    );
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(fetchCollectionsErrorAction({ error }));
  }
}

function* fetchCollectionByIdSaga(action: PayloadAction<string>) {
  try {
    const response: ResponsePayload<{ collection: Collection }> = yield call(
      fetchCollectionById,
      action.payload
    );
    yield put(
      fetchCollectionByIdCompletedAction({
        collection: response.responseDetails.collection,
      })
    );
  } catch (err: any) {
    const error = getErrorMessage(err);
    yield put(fetchCollectionsErrorAction({ error }));
  }
}

function* collectionSaga() {
  yield takeEvery(addCollectionInitiatedAction, addCollectionSaga);
  yield takeEvery(editCollectionByIdInitiatedAction, editCollectionByIdSaga);
  yield takeEvery(
    deleteCollectionByIdInitiatedAction,
    deleteCollectionByIdSaga
  );
  yield takeEvery(fetchCollectionsInitiatedAction, fetchCollectionsSaga);
  yield takeEvery(fetchCollectionByIdInitiatedAction, fetchCollectionByIdSaga);
}

export default collectionSaga;

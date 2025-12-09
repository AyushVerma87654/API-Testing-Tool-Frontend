import { all, fork } from "redux-saga/effects";
import userSaga from "./userSaga";
import collectionSaga from "./collectionSaga";
import environmentSaga from "./environmentSaga";
import requestSaga from "./requestSaga";

function* rootSaga() {
  yield all([
    fork(userSaga),
    fork(collectionSaga),
    fork(environmentSaga),
    fork(requestSaga),
  ]);
}

export default rootSaga;

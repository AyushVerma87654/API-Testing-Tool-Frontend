import { createSelector } from "@reduxjs/toolkit";
import { AppState } from "../store";

export const requestStateSelector = (state: AppState) => state.request;

export const requestsSelector = createSelector(
  [requestStateSelector],
  (state) => state.requests
);

export const requestsMapSelector = createSelector(
  [requestsSelector],
  (requests) => Object.values(requests)
);

export const responseSelector = createSelector(
  [requestStateSelector],
  (state) => state.response
);

export const selectedRequestIdSelector = createSelector(
  [requestStateSelector],
  (state) => state.selectedRequestId
);

export const selectedRequestSelector = createSelector(
  [requestsSelector, selectedRequestIdSelector],
  (requests, selectedRequestId) => requests[selectedRequestId]
);

export const requestLoadingSelector = createSelector(
  [requestStateSelector],
  (state) => state.loading
);

export const requestMessageSelector = createSelector(
  [requestStateSelector],
  (state) => state.message
);

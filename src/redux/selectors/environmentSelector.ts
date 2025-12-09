import { createSelector } from "@reduxjs/toolkit";
import { AppState } from "../store";

export const environmentStateSelector = (state: AppState) => state.environment;

export const environmentsSelector = createSelector(
  [environmentStateSelector],
  (state) => state.environments
);

export const environmentsMapSelector = createSelector(
  [environmentsSelector],
  (environments) => Object.values(environments)
);

export const selectedEnvironmentIdSelector = createSelector(
  [environmentStateSelector],
  (state) => state.selectedEnvironmentId
);

export const selectedEnvironmentSelector = createSelector(
  [environmentsSelector, selectedEnvironmentIdSelector],
  (environments, selectedEnvironmentId) => environments[selectedEnvironmentId]
);

export const isEnvModalOpenSelector = createSelector(
  [environmentStateSelector],
  (state) => state.isEnvModalOpen
);

export const environmentLoadingSelector = createSelector(
  [environmentStateSelector],
  (state) => state.loading
);

export const environmentMessageSelector = createSelector(
  [environmentStateSelector],
  (state) => state.message
);

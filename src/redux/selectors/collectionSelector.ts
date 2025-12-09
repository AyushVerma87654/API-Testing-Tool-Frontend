import { createSelector } from "@reduxjs/toolkit";
import { AppState } from "../store";

export const collectionStateSelector = (state: AppState) => state.collection;

export const collectionsSelector = createSelector(
  [collectionStateSelector],
  (state) => state.collections
);

export const collectionsMapSelector = createSelector(
  [collectionsSelector],
  (collections) => Object.values(collections)
);

export const selectedCollectionIdSelector = createSelector(
  [collectionStateSelector],
  (state) => state.selectedCollectionId
);

export const selectedCollectionSelector = createSelector(
  [collectionsSelector, selectedCollectionIdSelector],
  (collections, selectedCollectionId) => collections[selectedCollectionId]
);

export const collectionLoadingSelector = createSelector(
  [collectionStateSelector],
  (state) => state.loading
);

export const collectionMessageSelector = createSelector(
  [collectionStateSelector],
  (state) => state.message
);

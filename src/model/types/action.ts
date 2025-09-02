import {
  Dispatch
} from 'react';

import {
  EAction
} from '../enum';

import {
  ISearchResult,
  TMapView,
  IMarker
} from './common';
import {
  TMapApi
} from './amap-augment';

export type TModelAction = {
  type: EAction.SET_DOM_MAP_CONTAINER;
  payload: HTMLDivElement | null;
} | {
  type: EAction.SET_MAP_API;
  payload: TMapApi;
} | {
  type: EAction.SET_MAP_INSTANCE;
  payload: AMap.Map;
} | {
  type: EAction.SET_MAP_LAYERS;
  payload: [AMap.TileLayer, AMap.TileLayer, AMap.TileLayer];
} | {
  type: EAction.SET_MAP_CONTEXT_MENU;
  payload: AMap.ContextMenu | null;
} | {
  type: EAction.SET_VIEW;
  payload: TMapView;
} | {
  type: EAction.SET_MARKER;
  payload: IMarker | null;
} | {
  type: EAction.SET_SEARCH_KEYWORD;
  payload: string;
} | {
  type: EAction.SET_SEARCH_LOADING;
  payload: boolean;
} | {
  type: EAction.SET_SEARCH_RESULT_MAPPING;
  payload: [string, ISearchResult[]];
} | {
  type: EAction.SET_SEARCH_RESULT_LIST;
  payload: ISearchResult[];
} | {
  type: EAction.SET_IMAGE_DATA_FOR_SCREENSHOT;
  payload: string;
} | {
  type: EAction.SET_MASK_OVERLAY_VISIBLE;
  payload: boolean;
} | {
  type: EAction.TOGGLE_ROAD_NET_VISIBLE;
};

export type TModelDispatch = Dispatch<TModelAction>;

import {
  produce
} from 'immer';

import {
  IModelState
} from '../types';

export default function reduceSetMapLayers(state: IModelState, payload: [AMap.TileLayer, AMap.TileLayer, AMap.TileLayer]): IModelState {
  return produce(state, draft => {
    draft.mapLayers = payload;
  });
}

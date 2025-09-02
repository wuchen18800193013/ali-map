import {
  produce
} from 'immer';

import {
  TMapView,
  IModelState
} from '../types';

export default function reduceSetView(state: IModelState, payload: TMapView): IModelState {
  return produce(state, draft => {
    draft.view = payload;
  });
}

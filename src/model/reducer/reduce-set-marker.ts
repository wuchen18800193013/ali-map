import {
  produce
} from 'immer';

import {
  IMarker,
  IModelState
} from '../types';

export default function reduceSetMarker(state: IModelState, payload: IMarker | null): IModelState {
  return produce(state, draft => {
    draft.marker = payload;
  });
}

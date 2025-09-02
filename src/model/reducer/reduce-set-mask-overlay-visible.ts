import {
  produce
} from 'immer';

import {
  IModelState
} from '../types';

export default function reduceSetMaskOverlayVisible(state: IModelState, payload: boolean): IModelState {
  return produce(state, draft => {
    draft.maskOverlayVisible = payload;
  });
}

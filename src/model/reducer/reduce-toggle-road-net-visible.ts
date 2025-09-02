import {
  produce
} from 'immer';

import {
  IModelState
} from '../types';

export default function reduceToggleRoadNetVisible(state: IModelState): IModelState {
  return produce(state, draft => {
    draft.roadNetVisible = !draft.roadNetVisible;
  });
}

import {
  produce
} from 'immer';

import {
  IModelState
} from '../types';

export default function reduceSetDomMapContainer(state: IModelState, payload: HTMLDivElement | null): IModelState {
  return produce(state, draft => {
    (draft as IModelState).domMapContainer = payload;
  });
}

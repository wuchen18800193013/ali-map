import {
  produce
} from 'immer';

import {
  IModelState
} from '../types';

export default function reduceSetSearchKeyword(state: IModelState, payload: string): IModelState {
  return produce(state, draft => {
    draft.searchKeyword = payload;
  });
}

import {
  produce
} from 'immer';

import {
  IModelState
} from '../types';

export default function reduceSetMapInstance(state: IModelState, payload: AMap.Map): IModelState {
  return produce(state, draft => {
    (draft as IModelState).mapInstance = payload;
  });
}

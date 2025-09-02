import {
  produce
} from 'immer';

import {
  IModelState,
  TMapApi
} from '../types';

export default function reduceSetMapApi(state: IModelState, payload: TMapApi): IModelState {
  return produce(state, draft => {
    (draft as IModelState).mapApi = payload;
  });
}

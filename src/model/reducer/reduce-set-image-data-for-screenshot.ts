import {
  produce
} from 'immer';

import {
  IModelState
} from '../types';

export default function reduceSetImageDataForScreenshot(state: IModelState, payload: string): IModelState {
  return produce(state, draft => {
    draft.imageDataForScreenshot = payload;
  });
}

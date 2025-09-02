import {
  produce
} from 'immer';

import {
  IModelState,
  ISearchResult
} from '../types';

export default function reduceSetSearchResultMapping(state: IModelState, payload: [string, ISearchResult[]]): IModelState {
  return produce(state, draft => {
    draft.searchResultMapping[payload[0]] = payload[1];
  });
}

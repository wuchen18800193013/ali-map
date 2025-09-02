import {
  ISearchResult
} from '../types';

import useModelState from './_use-model-state';

export default function useSearchResultList(): ISearchResult[] {
  return useModelState().searchResultList;
}

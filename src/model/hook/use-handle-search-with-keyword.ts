import {
  useCallback
} from 'react';

import useDispatchSetSearchLoading from './use-dispatch-set-search-loading';
import useDispatchSetSearchResultList from './use-dispatch-set-search-result-list';
import useDispatchSetSearchResultMapping from './use-dispatch-set-search-result-mapping';
import useApiSearch from './use-api-search';

export default function useHandleSearchWithKeyword(): (keyword?: string) => void {
  const dispatchSetSearchLoading = useDispatchSetSearchLoading();
  const dispatchSetSearchResultList = useDispatchSetSearchResultList();
  const dispatchSetSearchResultMapping = useDispatchSetSearchResultMapping();
  const apiSearch = useApiSearch();
  
  return useCallback((keyword?: string) => {
    if (!keyword) {
      return;
    }
    
    dispatchSetSearchLoading(true);
    dispatchSetSearchResultList([]);
    
    apiSearch(keyword).then(list => {
      if (list) {
        dispatchSetSearchResultList(list);
      }
      
      if (list?.length) {
        dispatchSetSearchResultMapping([keyword, list]);
      }
    }).finally(() => dispatchSetSearchLoading(false));
  }, [dispatchSetSearchLoading, dispatchSetSearchResultList, apiSearch, dispatchSetSearchResultMapping]);
}

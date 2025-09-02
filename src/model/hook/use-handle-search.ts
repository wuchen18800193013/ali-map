import {
  useCallback
} from 'react';

import useModelState from './_use-model-state';
import useDispatchSetSearchResultList from './use-dispatch-set-search-result-list';
import useHandleSearchWithKeyword from './use-handle-search-with-keyword';

export default function useHandleSearch(): () => void {
  const {
    searchKeyword,
    searchResultMapping
  } = useModelState();
  const dispatchSetSearchResultList = useDispatchSetSearchResultList();
  const handleSearchWithKeyword = useHandleSearchWithKeyword();
  
  const keyword = searchKeyword.trim();
  
  return useCallback(() => {
    // 为保证 useHandleSearchWithKeyword 的纯粹，不再其里边判断（因为 useHandleSearchWithKeyword 要在 effect 里使用）
    const searchResultList = searchResultMapping[keyword];
    
    if (searchResultList) {
      dispatchSetSearchResultList(searchResultList); // 不重复请求，省钱
      
      return;
    }
    
    handleSearchWithKeyword(keyword);
  }, [keyword, searchResultMapping, handleSearchWithKeyword, dispatchSetSearchResultList]);
}

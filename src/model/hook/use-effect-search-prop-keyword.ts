import {
  useEffect
} from 'react';

import useModelProps from './_use-model-props';
import useHandleSearchWithKeyword from './use-handle-search-with-keyword';

/**
 * 首次进入时，若有 props.location 直接搜索
 */
export default function useEffectSearchPropKeyword(): void {
  const {
    location
  } = useModelProps();
  const handleSearchWithKeyword = useHandleSearchWithKeyword(); // 它的实现保证了基本不会变
  
  useEffect(() => {
    handleSearchWithKeyword(location);
  }, [location, handleSearchWithKeyword]);
}

import {
  ReactElement,
  ChangeEvent,
  useState,
  useCallback
} from 'react';
import styled from 'styled-components';
import {
  Dropdown,
  Input
} from 'antd';

import {
  mixinTypoEllipsis,
  mixinBgSecondary,
  mixinTextTertiary
} from '@lc/fork-console-base-theme';

import {
  useSearchKeyword,
  useSearchLoading,
  useSearchResultList,
  useHandleSetSearchKeyword,
  useHandleSearch,
  useHandleMarkSearchResult
} from '../../model';

const ScInputSearch = styled(Input.Search)`
  width: 320px;
`;
const ScDropdown = styled.div`
  margin: 2px 0 0 -12px;
  padding: 4px;
  width: 320px;
  background-color: #fff;
  border-radius: 4px;
  box-sizing: border-box;
`;
const ScDropdownItem = styled.div`
  padding: 4px 8px;
  cursor: pointer;
  ${mixinTypoEllipsis}
  
  &:hover {
    ${mixinBgSecondary}
  }
`;
const ScLoadingOrEmpty = styled.div`
  padding: 4px 8px;
  ${mixinTextTertiary}
`;

export default function ToolbarSearch(): ReactElement {
  const searchKeyword = useSearchKeyword();
  const searchLoading = useSearchLoading();
  const searchResultList = useSearchResultList();
  const handleSetSearchKeyword = useHandleSetSearchKeyword();
  const handleSearch = useHandleSearch();
  const handleMarkSearchResult = useHandleMarkSearchResult();
  
  const [stateDropdownVisible, setStateDropdownVisible] = useState(false);
  
  const handleDropdownVisibleChange = useCallback((value: boolean) => {
    setStateDropdownVisible(value);
  }, [setStateDropdownVisible]);
  const handleSearchInputChange = useCallback((e: ChangeEvent<HTMLInputElement>) => handleSetSearchKeyword(e.target.value), [handleSetSearchKeyword]);
  const handleSearchInputSearch = useCallback(() => {
    handleSearch();
    setStateDropdownVisible(true);
  }, [handleSearch]);
  
  const renderDropdown = useCallback((): ReactElement => {
    if (searchLoading) {
      return <ScDropdown>
        <ScLoadingOrEmpty>搜索中...</ScLoadingOrEmpty>
      </ScDropdown>;
    }
    
    if (searchResultList.length) {
      return <ScDropdown>
        {searchResultList.map(v => <ScDropdownItem key={v.id} onClick={() => {
          handleMarkSearchResult(v);
        }}>{v.name}</ScDropdownItem>)}
      </ScDropdown>;
    }
    
    return <ScDropdown>
      <ScLoadingOrEmpty>未找到相关结果</ScLoadingOrEmpty>
    </ScDropdown>;
  }, [searchLoading, searchResultList, handleMarkSearchResult]);
  
  return <Dropdown {...{
    open: stateDropdownVisible,
    popupRender: renderDropdown,
    onOpenChange: handleDropdownVisibleChange
  }}>
    <ScInputSearch {...{
      allowClear: true,
      enterButton: true,
      value: searchKeyword,
      loading: searchLoading,
      placeholder: '搜索地点',
      onChange: handleSearchInputChange,
      onSearch: handleSearchInputSearch
    }} />
  </Dropdown>;
}

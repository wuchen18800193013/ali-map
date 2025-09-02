import {
  ReactElement
} from 'react';
import styled from 'styled-components';
import {
  Space
} from 'antd';

import ToolbarBack from '../toolbar-back';
import ToolbarSearch from '../toolbar-search';
import ToolbarScreenshot from '../toolbar-screenshot';
import ToolbarRoadNet from '../toolbar-road-net';
import ToolbarViewSwitcher from '../toolbar-view-switcher';

const ScLeft = styled(Space)`
  position: absolute;
  top: 36px;
  left: 36px;
  z-index: 10;
`;
const ScRight = styled(Space)`
  position: absolute;
  top: 36px;
  right: 36px;
  z-index: 10;
`;

export default function Toolbar(): ReactElement {
  return <>
    <ScLeft>
      <ToolbarBack />
      <ToolbarSearch />
    </ScLeft>
    <ScRight>
      <ToolbarScreenshot />
      <ToolbarRoadNet />
      <ToolbarViewSwitcher />
    </ScRight>
  </>;
}

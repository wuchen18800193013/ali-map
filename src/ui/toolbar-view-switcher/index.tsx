import {
  ReactElement
} from 'react';
import styled from 'styled-components';
import {
  Radio
} from 'antd';

import Icon from '@lc/rc-icon';

import {
  usePropLayers,
  useView,
  useHandleSetView
} from '../../model';

const ScLabel = styled.span`
  margin-left: 8px;
`;

export default function ToolbarViewSwitcher(): ReactElement | null {
  const layers = usePropLayers();
  const view = useView();
  const handleSetView = useHandleSetView();
  
  if (!layers.includes('2d') || !layers.includes('satellite')) {
    return null;
  }
  
  return <Radio.Group {...{
    value: view,
    optionType: 'button',
    buttonStyle: 'solid',
    onChange: e => handleSetView(e.target.value)
  }}>
    <Radio value="satellite">
      <Icon type="map-satellite" size="m" />
      <ScLabel>卫星地图</ScLabel>
    </Radio>
    <Radio value="2d">
      <Icon type="map-2d" size="m" />
      <ScLabel>2D 地图</ScLabel>
    </Radio>
  </Radio.Group>;
}

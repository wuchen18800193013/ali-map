import {
  ReactElement
} from 'react';
import {
  Button
} from 'antd';

import Icon from '@lc/rc-icon';

import {
  useView,
  usePropLayers,
  useRoadNetVisible,
  useHandleToggleRoadNetVisible
} from '../../model';

export default function ToolbarRoadNet(): ReactElement | null {
  const layers = usePropLayers();
  const roadNetVisible = useRoadNetVisible();
  const handleToggleRoadNetVisible = useHandleToggleRoadNetVisible();
  const view = useView();
  
  return layers.includes('road-net') && view === 'satellite' ? <Button {...{
    icon: <Icon type="map-road-net" size="m" />,
    type: roadNetVisible ? 'primary' : 'default',
    onClick: handleToggleRoadNetVisible
  }}>路网</Button> : null;
}

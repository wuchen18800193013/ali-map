import {
  ReactElement
} from 'react';
import styled from 'styled-components';

import {
  useRefDomMapContainer
} from '../../model';

// amap-controls 必须设置，否则展示不出
const ScMapContainer = styled.div`
  width: 100%;
  height: 100%;
  
  .amap-controls {
    position: absolute;
    right: 0;
    z-index: 5;
    height: 100%;
  }
`;

export default function MapContainer(): ReactElement {
  const refDomMapContainer = useRefDomMapContainer();
  
  return <ScMapContainer ref={refDomMapContainer} />;
}

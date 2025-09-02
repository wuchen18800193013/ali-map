import {
  ReactElement
} from 'react';
import styled from 'styled-components';

import Toolbar from './toolbar';
import MapContainer from './map-container';
import MapScreenshot from './map-screenshot';
import MaskOverlay from './mask-overlay';

const ScUi = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  
  .amap-menu {
    min-width: 120px;
    
    li {
      cursor: pointer;
    }
  }
`;

export default function Ui(): ReactElement {
  return <ScUi>
    <Toolbar />
    <MapContainer />
    <MapScreenshot />
    <MaskOverlay />
  </ScUi>;
}

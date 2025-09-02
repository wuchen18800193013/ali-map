import {
  ReactElement
} from 'react';
import styled from 'styled-components';

import {
  useMaskOverlayMessage
} from '../../model';

const ScMaskOverlay = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  inset: 0;
  z-index: 40;
  background-color: hsl(0 0% 0% / 20%);
  color: #fff;
`;

export default function MaskOverlay(): ReactElement | null {
  const maskOverlayMessage = useMaskOverlayMessage();
  
  return maskOverlayMessage ? <ScMaskOverlay>
    {maskOverlayMessage}
  </ScMaskOverlay> : null;
}

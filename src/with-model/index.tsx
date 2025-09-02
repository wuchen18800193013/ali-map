import {
  ReactElement
} from 'react';

import Model, {
  MapProps
} from '../model';
import Ui from '../ui';

export default function SatelliteMap(props: MapProps): ReactElement {
  return <Model {...props}>
    <Ui />
  </Model>;
}

import {
  ReactElement
} from 'react';
import {
  Button
} from 'antd';

import Icon from '@lc/rc-icon';

import {
  useProps
} from '../../model';

export default function ToolbarBack(): ReactElement | null {
  const {
    onBack
  } = useProps();
  
  return onBack ? <Button {...{
    icon: <Icon type="back" />,
    onClick: onBack
  }} /> : null;
}

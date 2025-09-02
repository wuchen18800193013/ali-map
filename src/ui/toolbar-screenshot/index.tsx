import {
  ReactElement
} from 'react';
import {
  Button
} from 'antd';

import Icon from '@lc/rc-icon';

import {
  useProps,
  useHandleScreenshotStart
} from '../../model';

export default function ToolbarScreenshot(): ReactElement | null {
  const {
    screenshotLabel,
    onScreenshot
  } = useProps();
  const handleScreenshotStart = useHandleScreenshotStart();
  
  return onScreenshot ? <Button {...{
    icon: <Icon type="screenshot" size="m" />,
    onClick: handleScreenshotStart
  }}>{screenshotLabel || '截图'}</Button> : null;
}

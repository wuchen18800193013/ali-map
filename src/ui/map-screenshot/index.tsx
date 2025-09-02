import {
  ReactElement
} from 'react';

import Cropper from '@lc/rc-cropper';

import {
  useImageDataForScreenshot,
  useHandleScreenshotCancel,
  useHandleScreenshotConfirm
} from '../../model';

export default function MapScreenshotOverlay(): ReactElement | null {
  const imageDataForScreenshot = useImageDataForScreenshot();
  const handleScreenshotCancel = useHandleScreenshotCancel();
  const handleScreenshotConfirm = useHandleScreenshotConfirm();
  
  return imageDataForScreenshot ? <Cropper {...{
    zIndex: 20,
    imageUrl: imageDataForScreenshot,
    onCancel: handleScreenshotCancel,
    onConfirm: handleScreenshotConfirm
  }} /> : null;
}

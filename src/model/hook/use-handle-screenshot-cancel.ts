import {
  useCallback
} from 'react';

import useDispatchSetImageDataForScreenshot from './use-dispatch-set-image-data-for-screenshot';

export default function useHandleScreenshotCancel(): () => void {
  const dispatchSetImageDataForScreenshot = useDispatchSetImageDataForScreenshot();
  
  return useCallback(() => {
    dispatchSetImageDataForScreenshot('');
  }, [dispatchSetImageDataForScreenshot]);
}

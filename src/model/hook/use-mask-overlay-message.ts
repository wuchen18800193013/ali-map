import useModelState from './_use-model-state';

export default function useMaskOverlayMessage(): string {
  const {
    mapApi,
    maskOverlayVisible
  } = useModelState();
  
  if (!mapApi) {
    return '地图初始化中...';
  }
  
  return maskOverlayVisible ? '请稍候...' : '';
}

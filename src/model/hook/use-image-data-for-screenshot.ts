import useModelState from './_use-model-state';

export default function useImageDataForScreenshot(): string {
  return useModelState().imageDataForScreenshot;
}

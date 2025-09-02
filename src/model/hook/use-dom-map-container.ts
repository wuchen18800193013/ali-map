import useModelState from './_use-model-state';

export default function useDomMapContainer(): HTMLDivElement | null {
  return useModelState().domMapContainer;
}

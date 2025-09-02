import useModelState from './_use-model-state';

export default function useRoadNetVisible(): boolean {
  return useModelState().roadNetVisible;
}

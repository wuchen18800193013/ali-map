import useModelState from './_use-model-state';

export default function useSearchLoading(): boolean {
  return useModelState().searchLoading;
}

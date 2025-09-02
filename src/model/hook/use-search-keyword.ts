import useModelState from './_use-model-state';

export default function useSearchKeyword(): string {
  return useModelState().searchKeyword;
}

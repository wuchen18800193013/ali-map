import useModelState from './_use-model-state';

export default function useMapInstance(): AMap.Map | null {
  return useModelState().mapInstance;
}

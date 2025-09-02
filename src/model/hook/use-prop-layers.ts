import {
  TMapLayer
} from '../types';

import useModelProps from './_use-model-props';

export const DEFAULT_PROP_LAYERS: TMapLayer[] = ['2d'];

export default function usePropLayers(): TMapLayer[] {
  const {
    layers
  } = useModelProps();
  
  return layers?.length ? layers : DEFAULT_PROP_LAYERS;
}

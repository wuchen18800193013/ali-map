import {
  TMapView
} from '../types';

import useModelState from './_use-model-state';
import usePropLayers from './use-prop-layers';

export default function useView(): TMapView {
  const layers = usePropLayers();
  const {
    view
  } = useModelState();
  
  if (layers.includes(view)) {
    return view;
  }
  
  if (layers.includes('2d')) {
    return '2d';
  }
  
  if (layers.includes('satellite')) {
    return 'satellite';
  }
  
  return '2d';
}

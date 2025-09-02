import {
  IModelProps,
  IModelState
} from '../types';

export default function createInitialState(props: IModelProps): IModelState {
  return {
    domMapContainer: null,
    mapApi: null,
    mapInstance: null,
    mapLayers: null,
    mapContextMenu: null,
    view: props.defaultView ?? '2d',
    marker: props.coords ? {
      address: props.location ?? '',
      coords: props.coords
    } : null,
    searchKeyword: props.location ?? '',
    searchLoading: false,
    searchResultList: [],
    searchResultMapping: {},
    roadNetVisible: props.defaultRoadNetVisible ?? false,
    maskOverlayVisible: false,
    imageDataForScreenshot: ''
  };
}

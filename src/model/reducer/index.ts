import {
  IModelState,
  TModelAction
} from '../types';
import {
  EAction
} from '../enum';

import reduceSetDomMapContainer from './reduce-set-dom-map-container';
import reduceSetMapApi from './reduce-set-map-api';
import reduceSetMapInstance from './reduce-set-map-instance';
import reduceSetMapLayers from './reduce-set-map-layers';
import reduceSetView from './reduce-set-view';
import reduceSetMarker from './reduce-set-marker';
import reduceSetSearchKeyword from './reduce-set-search-keyword';
import reduceSetSearchLoading from './reduce-set-search-loading';
import reduceSetSearchResultMapping from './reduce-set-search-result-mapping';
import reduceSetSearchResultList from './reduce-set-search-result-list';
import reduceSetImageDataForScreenshot from './reduce-set-image-data-for-screenshot';
import reduceSetMaskOverlayVisible from './reduce-set-mask-overlay-visible';
import reduceToggleRoadNetVisible from './reduce-toggle-road-net-visible';

export default function reducer(state: IModelState, action: TModelAction): IModelState {
  switch (action.type) {
  case EAction.SET_DOM_MAP_CONTAINER:
    return reduceSetDomMapContainer(state, action.payload);
  case EAction.SET_MAP_API:
    return reduceSetMapApi(state, action.payload);
  case EAction.SET_MAP_INSTANCE:
    return reduceSetMapInstance(state, action.payload);
  case EAction.SET_MAP_LAYERS:
    return reduceSetMapLayers(state, action.payload);
  case EAction.SET_VIEW:
    return reduceSetView(state, action.payload);
  case EAction.SET_MARKER:
    return reduceSetMarker(state, action.payload);
  case EAction.SET_SEARCH_KEYWORD:
    return reduceSetSearchKeyword(state, action.payload);
  case EAction.SET_SEARCH_LOADING:
    return reduceSetSearchLoading(state, action.payload);
  case EAction.SET_SEARCH_RESULT_MAPPING:
    return reduceSetSearchResultMapping(state, action.payload);
  case EAction.SET_SEARCH_RESULT_LIST:
    return reduceSetSearchResultList(state, action.payload);
  case EAction.SET_IMAGE_DATA_FOR_SCREENSHOT:
    return reduceSetImageDataForScreenshot(state, action.payload);
  case EAction.SET_MASK_OVERLAY_VISIBLE:
    return reduceSetMaskOverlayVisible(state, action.payload);
  case EAction.TOGGLE_ROAD_NET_VISIBLE:
    return reduceToggleRoadNetVisible(state);
  default:
    return state;
  }
}

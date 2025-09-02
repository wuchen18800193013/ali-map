import useEffectInit from './use-effect-init';
import useEffectSetMapLayers from './use-effect-set-map-layers';
import useEffectMoveToPropCoords from './use-effect-move-to-prop-coords';
import useEffectAddMarker from './use-effect-add-marker';
import useEffectSetupContextMenu from './use-effect-setup-context-menu';
import useEffectSearchPropKeyword from './use-effect-search-prop-keyword';
import useEffectDisablePinchZoom from './use-effect-disable-pinch-zoom';
import useEffectDestroy from './use-effect-destroy';

export default function useEffects(): void {
  useEffectInit();
  useEffectSetMapLayers();
  useEffectMoveToPropCoords();
  useEffectAddMarker();
  useEffectSetupContextMenu();
  useEffectSearchPropKeyword();
  useEffectDisablePinchZoom();
  useEffectDestroy();
}

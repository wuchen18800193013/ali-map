import {
  TMapApi
} from './amap-augment';
import {
  TMapView,
  ISearchResult,
  IMarker
} from './common';

export interface IModelState {
  domMapContainer: HTMLDivElement | null;
  mapApi: TMapApi | null; // 避免使用全局 AMap 对象（虽然通常会有）
  mapInstance: AMap.Map | null;
  mapLayers: [AMap.TileLayer, AMap.TileLayer, AMap.TileLayer] | null; // 2D / Satellite / RoadNet
  mapContextMenu: AMap.ContextMenu | null;
  view: TMapView;
  marker: IMarker | null;
  searchKeyword: string;
  searchLoading: boolean;
  searchResultList: ISearchResult[];
  searchResultMapping: Record<string, ISearchResult[]>; // 避免重复请求，要 ￥
  roadNetVisible: boolean;
  maskOverlayVisible: boolean;
  imageDataForScreenshot: string;
}

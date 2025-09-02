import '@amap/amap-jsapi-types'; // 💩💩💩💩 全局污染，且类型不完整

export interface IPlaceSearchOptions {
  // city 指定搜索所在城市，支持传入格式有：城市名、citycode 和 adcode
  city: string;
  extensions: 'complete';
}

export interface IPlaceSearchResultPoi {
  id: string;
  name: string;
  address: string;
  location: AMap.LngLat;
}

export interface IPlaceSearchResult {
  info?: 'OK' | 'anything else i do not know';
  poiList?: {
    // count: number;
    // pageIndex: number;
    // pageSize: number;
    pois: IPlaceSearchResultPoi[] | null;
  };
}

export interface IGeocoderOptions {
  city?: string;
  extensions?: 'base';
}

export declare class PlaceSearch extends AMap.Control {
  constructor(options: IPlaceSearchOptions);
  search(keyword: string, callback: (status: 'complete' | 'anything else i do not know', result: IPlaceSearchResult) => void): void;
}

export declare class Geocoder extends AMap.Control {
  constructor(options: IGeocoderOptions);
}

export type TMapApi = typeof window.AMap & {
  Scale: AMap.Control;
  ControlBar: AMap.Control;
  ToolBar: AMap.Control;
  PlaceSearch: PlaceSearch;
  Geocoder: Geocoder;
};

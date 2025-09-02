export type TCoords = [number, number];
export type TMapLayer = 'satellite' | '2d' | 'road-net';
export type TMapView = Exclude<TMapLayer, 'road-net'>;

/**
 * 简化版搜索结果
 */
export interface ISearchResult {
  id: string;
  name: string;
  coords: TCoords;
}

export interface IScreenshotResult {
  imageData: string;
  northArrow: number;
  scale: number;
}

export interface IMarker {
  address: string;
  coords: TCoords;
}

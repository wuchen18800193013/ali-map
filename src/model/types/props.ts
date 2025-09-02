import {
  TMapLayer,
  TMapView,
  TCoords,
  IScreenshotResult
} from './common';

export interface IModelProps {
  /**
   * 允许自定义哪些视图，默认只有一个 2D 的
   */
  layers?: TMapLayer[];
  defaultView?: TMapView;
  coords?: TCoords | null; // [经度 longitude, 纬度 latitude]
  location?: string; // 预设在搜索框的地址
  markLabel?: string; // 自定义「选取地址」文案
  screenshotLabel?: string; // 自定义「截图」文案
  defaultRoadNetVisible?: boolean; // 默认是否显示路网
  /**
   * 将在顶部工具栏左侧添加「返回」按钮
   */
  onBack?(): void;
  /**
   * 选取位置回调，将决定是否有该功能入口（右键菜单），若返回的是 Promise 会有一层遮罩
   */
  onMark?(result: TCoords, address: string): Promise<unknown> | void;
  /**
   * 截图回调，将决定是否有截图功能（工具栏 + 右键菜单），若返回的是 Promise 会有一层遮罩
   */
  onScreenshot?(result: IScreenshotResult): Promise<unknown> | void;
}

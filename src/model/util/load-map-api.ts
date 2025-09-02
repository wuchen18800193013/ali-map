import {
  load
} from '@amap/amap-jsapi-loader';

import {
  TMapApi
} from '../types';

/**
 * 重要说明：不把 key 作为组件的一个 prop 自定义的原因
 *
 * 1. 「安全密钥」和「开发者 Key」需成对出现，且前者目前是明文写到全局对象的
 * 2. 此组件仅用于良策，可在良策业务下通用，不需自定义
 */
export default function loadMapApi(): Promise<TMapApi> {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-expect-error
  window._AMapSecurityConfig = { // https://lbs.amap.com/api/javascript-api-v2/guide/abc/jscode
    securityJsCode: '17da8e4d4f32c3fa918214c73c39d3e7' // 安全密钥
  };
  
  return load({ // 它有缓存，不需要自己搞缓存
    key: '20c23b923751dbb6a343f595c008929b', // 开发者 Key
    version: '2.0', // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
    plugins: [ // 需要使用的的插件列表 https://lbs.amap.com/api/javascript-api-v2/guide/abc/plugins-list
      'AMap.AutoComplete',
      'AMap.PlaceSearch',
      'AMap.Geocoder',
      'AMap.Geolocation',
      'AMap.ContextMenu',
      'AMap.Scale',
      'AMap.ToolBar',
      'AMap.ControlBar',
      'AMap.MapType',
      'AMap.MapsEvent',
      'AMap.MouseTool'
    ]
  });
}

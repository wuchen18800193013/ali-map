import {
  useCallback
} from 'react';

import errorPrompt from '@lc/error-prompt';

import {
  TMapApi
} from '../types';
import {
  loadMapApi
} from '../util';

import useModelProps from './_use-model-props';
import useDomMapContainer from './use-dom-map-container';
import useMapInstance from './use-map-instance';
import useDispatchSetMapApi from './use-dispatch-set-map-api';
import useDispatchSetMapInstance from './use-dispatch-set-map-instance';
import useDispatchSetMapLayers from './use-dispatch-set-map-layers';
import useModelState from './_use-model-state';

export default function useHandleInit(): () => void {
  const {
    coords
  } = useModelProps();
  const domMapContainer = useDomMapContainer();
  const mapInstance = useMapInstance();
  const dispatchSetMapApi = useDispatchSetMapApi();
  const dispatchSetMapInstance = useDispatchSetMapInstance();
  const dispatchSetMapLayers = useDispatchSetMapLayers();
  const { roadNetVisible } = useModelState();
  
  return useCallback(() => {
    if (!domMapContainer || mapInstance) {
      return;
    }
    
    loadMapApi().then((mapApi: TMapApi) => {
      dispatchSetMapApi(mapApi);
      
      const map = new mapApi.Map(domMapContainer, {
        viewMode: '2D',
        zoom: 16, // 初始化地图级别
        layers: [],
        WebGLParams: { // 加上这串代码
          preserveDrawingBuffer: true
        },
        center: coords ? [coords[0], coords[1]] : undefined // coords 好像会被内部修改
      });
      
      new mapApi.MouseTool(map);
      
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      map.addControl(new mapApi.Scale({
        position: {
          bottom: '18px',
          right: '100px'
        }
      }));
      
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      map.addControl(new mapApi.ControlBar({
        position: {
          bottom: '90px',
          right: '10px'
        }
      }));
      
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      map.addControl(new mapApi.ToolBar({
        position: {
          bottom: '10px',
          right: '40px'
        }
      }));

      map.on('complete', () => {
        dispatchSetMapInstance(map);
        dispatchSetMapLayers([
          new mapApi.TileLayer(),
          new mapApi.TileLayer.Satellite(),
          new mapApi.TileLayer.RoadNet()
        ]);

        if (roadNetVisible) {
          const roadLayer = new mapApi.TileLayer.RoadNet();
          map.add(roadLayer);
        }
      });
      
    }).catch(errorPrompt);
  }, [domMapContainer, mapInstance, dispatchSetMapApi, coords, dispatchSetMapInstance, dispatchSetMapLayers]);
}

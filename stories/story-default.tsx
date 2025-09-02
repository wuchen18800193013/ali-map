import {
  ReactElement,
  useState
} from 'react';

import {
  Button,
  LongArticle
} from '@kcuf/demo-rc';

import Amap, {
  MapScreenshotResult
} from '../src';

export default function StoryDefault(): ReactElement {
  const [stateUsing, setStateUsing] = useState(false);
  
  return stateUsing ? <Amap {...{
    location: "浙江省杭州市西湖区西湖街道杭州西湖风景名胜区雷峰塔景区雷峰塔",
    coords: ['120.149689', '30.231535'],
    layers: ['2d', 'satellite', 'road-net'],
    defaultView: 'satellite',
    defaultRoadNetVisible: true,
    markLabel: '',
    screenshotLabel: '',
    onBack() {
      setStateUsing(false);
    },
    onMark(coords: [number, number], address: string): void {
      console.info('onMark', coords, address); // eslint-disable-line no-console
    },
    onScreenshot(result: MapScreenshotResult): void {
      console.info('onScreenshot', result); // eslint-disable-line no-console
    }
  }} /> : <>
    <Button {...{
      label: '打开地图',
      onClick: () => setStateUsing(true)
    }} />
    <LongArticle />
  </>;
}

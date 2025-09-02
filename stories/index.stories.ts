import Amap from '../src';

import {
  TMeta
} from './types';

import 'cropperjs/dist/cropper.css'; // 要求使用者自行加载（未用 CSS-in-JS）

import './index.css';

const meta = {
  title: 'Amap',
  component: Amap,
  parameters: {
    layout: 'fullscreen'
  },
  tags: ['autodocs']
} satisfies TMeta;

export default meta;

export { default as Default } from './story-default';

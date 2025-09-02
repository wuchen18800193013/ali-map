import {
  useEffect
} from 'react';

import useMapInstance from './use-map-instance';

export default function useEffectDestroy(): void {
  const mapInstance = useMapInstance();
  
  useEffect(() => {
    return () => {
      try {
        mapInstance?.destroy();
      } catch (_err) {
        // 可能报错
        // NotFoundError: Node.removeChild: The node to be removed is not a child of this node
      }
    };
  }, [mapInstance]);
}

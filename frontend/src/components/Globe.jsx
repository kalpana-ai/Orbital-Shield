import { useEffect, useRef, useState } from 'react';
import GlobeGL from 'react-globe.gl';
import {
  AUTO_ROTATE_SPEED,
  GLOBE_TEXTURES,
  SPACE_BACKGROUND_COLOR,
} from '../config/globe';
import {
  EARTH_RADIUS_KM,
  SATELLITE_TRANSITION_MS,
} from '../config/satellites';
import {
  altitudeToGlobeUnits,
  formatSatelliteLabel,
  getSatelliteColor,
} from '../utils/satelliteMotion';

/**
 * Tracks the size of a container so the WebGL canvas stays responsive.
 */
function useContainerSize(containerRef) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const updateSize = () => {
      const { width, height } = element.getBoundingClientRect();
      setSize({
        width: Math.floor(width),
        height: Math.floor(height),
      });
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(element);

    return () => observer.disconnect();
  }, [containerRef]);

  return size;
}

/**
 * Rotating 3D Earth with mock satellites rendered as animated points.
 */
export default function Globe({ satellites = [] }) {
  const containerRef = useRef(null);
  const globeRef = useRef(null);
  const { width, height } = useContainerSize(containerRef);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

    const controls = globe.controls();
    controls.autoRotate = true;
    controls.autoRotateSpeed = AUTO_ROTATE_SPEED;
    controls.enableZoom = true;
    controls.enablePan = false;
    controls.minDistance = 180;
    controls.maxDistance = 400;
  }, [width, height]);

  const isReady = width > 0 && height > 0;

  return (
    <div
      ref={containerRef}
      className="h-full w-full min-h-[280px]"
      aria-label="Rotating Earth globe with satellites"
    >
      {isReady && (
        <GlobeGL
          ref={globeRef}
          width={width}
          height={height}
          globeImageUrl={GLOBE_TEXTURES.earth}
          backgroundImageUrl={GLOBE_TEXTURES.background}
          backgroundColor={SPACE_BACKGROUND_COLOR}
          animateIn
          showAtmosphere
          atmosphereColor="#22d3ee"
          atmosphereAltitude={0.12}
          pointsData={satellites}
          pointLat="latitude"
          pointLng="longitude"
          pointAltitude={(sat) =>
            altitudeToGlobeUnits(sat.altitude, EARTH_RADIUS_KM)
          }
          pointColor={(sat) => getSatelliteColor(sat.status)}
          pointRadius={0.22}
          pointLabel={formatSatelliteLabel}
          pointsTransitionDuration={SATELLITE_TRANSITION_MS}
          pointsMerge={false}
        />
      )}
    </div>
  );
}

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

export default function MapView({ position }) {
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (mapRef.current) return;

    mapRef.current = new maplibregl.Map({
      container: "map",
      style: "https://demotiles.maplibre.org/style.json",
      center: [position.lng, position.lat],
      zoom: 14
    });

    markerRef.current = new maplibregl.Marker()
      .setLngLat([position.lng, position.lat])
      .addTo(mapRef.current);
  }, []);

  useEffect(() => {
    markerRef.current?.setLngLat([position.lng, position.lat]);
  }, [position]);

  return <div id="map" style={{ height: 300 }} />;
}

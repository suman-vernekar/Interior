import { useEffect, useRef } from 'react';

// Dynamically load Leaflet CSS once
let leafletLoaded = false;
function ensureLeafletCSS() {
  if (leafletLoaded) return;
  leafletLoaded = true;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
  document.head.appendChild(link);
}

/**
 * OSMMap — renders an interactive Leaflet map with POI markers.
 *
 * Props:
 *   center   : [lat, lon]  — map center
 *   zoom     : number      — initial zoom (default 13)
 *   markers  : Array<{ id, lat, lon, name, address, website, phone, opening_hours, osm_url }>
 *   height   : string      — CSS height (default '420px')
 */
export default function OSMMap({ center, zoom = 13, markers = [], height = '420px' }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);

  // Boot Leaflet once
  useEffect(() => {
    ensureLeafletCSS();

    import('leaflet').then((L) => {
      const Leaflet = L.default || L;

      // Fix default icon paths broken by bundlers
      delete Leaflet.Icon.Default.prototype._getIconUrl;
      Leaflet.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      if (!mapRef.current && containerRef.current) {
        const map = Leaflet.map(containerRef.current, { zoomControl: true }).setView(
          center || [12.9716, 77.5946],
          zoom
        );

        Leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
        }).addTo(map);

        mapRef.current = map;
        layerRef.current = Leaflet.layerGroup().addTo(map);
      }
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        layerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update center/zoom when props change
  useEffect(() => {
    if (mapRef.current && center) {
      mapRef.current.setView(center, zoom);
    }
  }, [center, zoom]);

  // Re-draw markers whenever they change
  useEffect(() => {
    import('leaflet').then((L) => {
      const Leaflet = L.default || L;
      if (!layerRef.current) return;

      layerRef.current.clearLayers();

      markers.forEach((m) => {
        if (m.lat == null || m.lon == null) return;

        const popup = `
          <div style="min-width:180px;font-family:sans-serif">
            <strong style="font-size:14px">${m.name}</strong>
            ${m.address ? `<p style="margin:4px 0;font-size:12px;color:#555">${m.address}</p>` : ''}
            ${m.phone ? `<p style="margin:2px 0;font-size:12px">📞 ${m.phone}</p>` : ''}
            ${m.opening_hours ? `<p style="margin:2px 0;font-size:12px">🕐 ${m.opening_hours}</p>` : ''}
            <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">
              ${m.website ? `<a href="${m.website}" target="_blank" rel="noopener" style="font-size:12px;color:#2563eb">🌐 Website</a>` : ''}
              <a href="${m.osm_url}" target="_blank" rel="noopener" style="font-size:12px;color:#16a34a">🗺 OpenStreetMap</a>
            </div>
          </div>`;

        Leaflet.marker([m.lat, m.lon]).addTo(layerRef.current).bindPopup(popup);
      });
    });
  }, [markers]);

  return (
    <div style={{ position: 'relative' }}>
      <div ref={containerRef} style={{ width: '100%', height, borderRadius: '12px', zIndex: 0 }} />
      <div
        style={{
          position: 'absolute',
          bottom: 8,
          left: 8,
          background: 'rgba(255,255,255,0.85)',
          padding: '2px 6px',
          borderRadius: 4,
          fontSize: 11,
          zIndex: 1000,
          pointerEvents: 'none',
        }}
      >
        © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors
      </div>
    </div>
  );
}

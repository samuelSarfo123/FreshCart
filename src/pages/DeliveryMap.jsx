import  {useEffect, useRef, useState } from "react";
import {
  MapContainer,
  CircleMarker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import {
  MaptilerLayer,
  Language,
} from "@maptiler/leaflet-maptilersdk";

import "leaflet/dist/leaflet.css";

const KUWAIT_CENTER = [29.3759, 47.9774];
function MultilingualMapLayer({ language, apiKey }) {
  const map = useMap();
  const layerRef = useRef(null);

  useEffect(() => {
    if (!apiKey) return;

    const layer = new MaptilerLayer({
      apiKey,
      style: `https://api.maptiler.com/maps/streets-v4/style.json?key=${encodeURIComponent(apiKey)}`,
      language: Language.ENGLISH,
    });

    layer.addTo(map);
    layerRef.current = layer;

    return () => {
      layerRef.current = null;
      map.removeLayer(layer);
    };
  }, [map, apiKey]);

  useEffect(() => {
    layerRef.current?.setLanguage(
      language === "ar" ? Language.ARABIC : Language.ENGLISH
    );
  }, [language, apiKey]);

  return null;
}
function LocationPicker({ position, onChange }) {
  useMapEvents({
    click(event) {
      onChange({
        lat: event.latlng.lat,
        lng: event.latlng.lng,
      });
    },
  });

  if (!position) return null;

  return (
    <CircleMarker
      center={[position.lat, position.lng]}
      radius={10}
      pathOptions={{
        color: "#ffffff",
        weight: 3,
        fillColor: "#15803d",
        fillOpacity: 1,
      }}
    >
      <Popup>Your selected delivery location</Popup>
    </CircleMarker>
  );
}

function LocationButton({ onChange }) {
  const map = useMap();
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState("");

  function locateCustomer() {
    if (!navigator.geolocation) {
      setError("Location is unavailable. Please select a point on the map.");
      return;
    }

    setLocating(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const location = {
          lat: coords.latitude,
          lng: coords.longitude,
        };

        onChange(location);
        map.flyTo([location.lat, location.lng], 16);
        setLocating(false);
      },
      () => {
        setError(
          "We couldn't access your location. Click the map to select it."
        );
        setLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  }

  return (
    <div className="delivery-map-tools">
      <button
        type="button"
        onClick={locateCustomer}
        disabled={locating}
      >
        {locating ? "Finding location..." : "Use my location"}
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  );
}

export default function DeliveryMap({ position, onChange }) {
  const [mapLanguage, setMapLanguage] = useState("en");

  const apiKey = import.meta.env.VITE_MAPTILER_KEY;
 
  return (
 <fieldset className="checkout-panel delivery-location">
  <legend>Delivery pin</legend>

  <p>Click the map to mark your building entrance.</p>

  <label className="map-language-selector">
    <span>Map language / لغة الخريطة</span>

    <select
      value={mapLanguage}
      onChange={(event) => setMapLanguage(event.target.value)}
    >
      <option value="en">English</option>
      <option value="ar">العربية</option>
    </select>
  </label>

  {apiKey ? (
    <MapContainer
      center={KUWAIT_CENTER}
      zoom={12}
      className="delivery-map"
      scrollWheelZoom={false}
    >
      <MultilingualMapLayer
        language={mapLanguage}
        apiKey={apiKey}
      />

      <LocationPicker
        position={position}
        onChange={onChange}
      />

      <LocationButton onChange={onChange} />
    </MapContainer>
  ) : (
    <p role="alert">
      Map unavailable. Please try again later.
    </p>
  )}

  {position ? (
    <p className="delivery-pin-status" role="status">
      Delivery pin selected: {position.lat.toFixed(5)},{" "}
      {position.lng.toFixed(5)}
    </p>
  ) : (
    <p className="delivery-pin-status">
      No delivery pin selected yet.
    </p>
  )}

  <p className="delivery-location-note">
     Select your delivery pin, then confirm the building and apartment details above.
  </p>
</fieldset>
  );
}
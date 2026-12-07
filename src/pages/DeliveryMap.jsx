import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

const KUWAIT_CENTER = [29.3759, 47.9774];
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
  return (
    <fieldset className="checkout-panel delivery-location">
      <legend>Delivery pin</legend>
      <p>Click the map to mark your building entrance.</p>

      <MapContainer
        center={KUWAIT_CENTER}
        zoom={12}
        className="delivery-map"
        scrollWheelZoom={false}
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
          maxZoom={19}
        />
        <LocationPicker position={position} onChange={onChange} />
        <LocationButton onChange={onChange} />
      </MapContainer>

      {position ? (
        <p className="delivery-pin-status" role="status">
          Delivery pin selected: {position.lat.toFixed(5)},{" "}
          {position.lng.toFixed(5)}
        </p>
      ) : (
        <p className="delivery-pin-status">No delivery pin selected yet.</p>
      )}

      <p className="delivery-location-note">
        Select your delivery pin, then confirm the building and apartment details above.
      </p>
    </fieldset>
  );
}

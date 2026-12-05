import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Link } from "react-router-dom";
import marker from "../../assets/images/companyLandingpageImages//marker.png";
import markerShadow from "../../assets/images/companyLandingpageImages/marker-shadow.png";
import L from "leaflet";

const Map = () => {
  const position = [36.213646213649184, 57.68597577610848];

  const customIcon = L.icon({
    iconUrl: marker,
    iconSize: [30, 40],
    iconAnchor: [15, 30],
    popupAnchor: [-1.5, -30],
    shadowUrl: markerShadow,
    shadowSize: [28, 28],
    shadowAnchor: [8,19],
  });

  return (
    <section className="h-96 w-full z-[1000]">
      <MapContainer
        className="w-full h-full font-['vazir']"
        center={position}
        zoom={15}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution="Open street map"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker icon={customIcon} position={[36.219413, 57.697351]}>
          <Popup>
            <Link to="/don_club">کافه دن کلاب </Link> <br /> یکی از مشتریان ما
          </Popup>
        </Marker>
      </MapContainer>
    </section>
  );
};

export default Map;

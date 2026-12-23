import { useEffect, useRef, useState } from "react";
import "./App.css";

const categories = [
  { id: "all", label: "All", icon: "grid" },
  { id: "food", label: "Food", icon: "fork" },
  { id: "coffee", label: "Coffee", icon: "coffee" },
  { id: "park", label: "Parks", icon: "leaf" },
  { id: "hotel", label: "Hotels", icon: "bed" },
];

const places = [
  { name: "Upper Lake", category: "park", lat: 23.2414, lng: 77.3789, detail: "Lake & viewpoint · Bhopal" },
  { name: "Indian Coffee House", category: "coffee", lat: 23.2324, lng: 77.4130, detail: "Coffee · Bhopal" },
  { name: "Chatori Gali", category: "food", lat: 23.2599, lng: 77.4126, detail: "Street food · Bhopal" },
  { name: "Jehan Numa Palace", category: "hotel", lat: 23.2382, lng: 77.3973, detail: "Hotel · Bhopal" },
  { name: "Khajuraho Temples", category: "park", lat: 24.8520, lng: 79.9208, detail: "UNESCO heritage site · Khajuraho" },
  { name: "Sanchi Stupa", category: "park", lat: 23.4804, lng: 77.7397, detail: "Buddhist monument · Sanchi" },
];

function Icon({ name, size = 20 }) {
  const icons = {
    search: "M21 21l-4.35-4.35m1.35-5.15a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z",
    menu: "M4 6h16M4 12h16M4 18h16",
    locate: "M12 8a4 4 0 100 8 4 4 0 000-8zm0-6v3m0 14v3M2 12h3m14 0h3",
    layers: "M12 3l9 5-9 5-9-5 9-5zm-9 9l9 5 9-5M3 16l9 5 9-5",
    plus: "M12 5v14M5 12h14",
    minus: "M5 12h14",
    close: "M6 6l12 12M18 6L6 18",
    route: "M5 19l3-14h8l3 14M8 19h8M9 9h6",
    grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
    fork: "M7 3v7m3-7v7M5 3v6a3 3 0 003 3v9m8-18v18m0-18c3 2 3 7 0 9",
    coffee: "M5 8h12v7a5 5 0 01-5 5H10a5 5 0 01-5-5V8zm12 2h2a3 3 0 010 6h-2M8 3v2m4-2v2",
    leaf: "M20 4C10 4 5 9 5 15c0 3 2 5 5 5 6 0 10-6 10-16zM5 20c3-6 7-9 12-12",
    bed: "M3 18v-7m18 7v-7M3 15h18M5 11V7h14v4M7 7v4m10-4v4",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name] || icons.grid} />
    </svg>
  );
}

export default function App() {
  const mapNode = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const routeRef = useRef(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState(null);
  const [searching, setSearching] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (!mapNode.current || mapRef.current) return;
    const L = window.L;
    if (!L) return;

    const map = L.map(mapNode.current, { zoomControl: false, attributionControl: true }).setView([23.2599, 77.4126], 6);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap",
    }).addTo(map);
    mapRef.current = map;

    const initMarkers = () => {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];
      places.forEach((place) => {
        if (category !== "all" && place.category !== category) return;
        const marker = L.circleMarker([place.lat, place.lng], {
          radius: 7,
          fillColor: "#ffffff",
          color: "#111111",
          weight: 3,
          fillOpacity: 1,
        }).addTo(map).on("click", () => setSelected(place));
        markersRef.current.push(marker);
      });
    };
    initMarkers();

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current || !window.L) return;
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];
    const L = window.L;
    places.forEach((place) => {
      if (category !== "all" && place.category !== category) return;
      const marker = L.circleMarker([place.lat, place.lng], {
        radius: 7,
        fillColor: "#ffffff",
        color: "#111111",
        weight: 3,
        fillOpacity: 1,
      }).addTo(mapRef.current).on("click", () => setSelected(place));
      markersRef.current.push(marker);
    });
  }, [category]);

  async function searchPlace(event) {
    event?.preventDefault();
    const term = query.trim();
    if (!term) return;
    setSearching(true);
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(term)}`);
      const results = await response.json();
      if (results[0] && mapRef.current) {
        const result = results[0];
        mapRef.current.setView([Number(result.lat), Number(result.lon)], 14);
        setSelected({ name: result.display_name.split(",")[0], detail: result.display_name, lat: Number(result.lat), lng: Number(result.lon) });
      }
    } finally {
      setSearching(false);
    }
  }

  function locateMe() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((position) => {
      const latlng = [position.coords.latitude, position.coords.longitude];
      mapRef.current?.setView(latlng, 15);
      setSelected({ name: "Your location", detail: "Current location", lat: latlng[0], lng: latlng[1] });
    });
  }

  function zoom(direction) {
    direction > 0 ? mapRef.current?.zoomIn() : mapRef.current?.zoomOut();
  }

  async function showRoute() {
    if (!selected || !mapRef.current || !window.L) return;
    if (routeRef.current) routeRef.current.remove();
    const start = [23.2599, 77.4126];
    try {
      const response = await fetch(`https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${selected.lng},${selected.lat}?overview=full&geometries=geojson`);
      const data = await response.json();
      if (data.routes?.[0]) {
        routeRef.current = window.L.geoJSON(data.routes[0].geometry, { style: { color: "#111111", weight: 5, opacity: 0.9 } }).addTo(mapRef.current);
        mapRef.current.fitBounds(routeRef.current.getBounds(), { padding: [50, 50] });
      }
    } catch {
      // Keep the selected place visible if routing is unavailable.
    }
  }

  const visiblePlaces = places.filter((place) => category === "all" || place.category === category);

  return (
    <main className="app">
      <header className="topbar">
        <button className="icon-button menu-button" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle menu"><Icon name="menu" /></button>
        <div className="brand">Aman <span>Map</span></div>
        <form className="search" onSubmit={searchPlace}>
          <Icon name="search" size={19} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search places or addresses" aria-label="Search" />
          {query && <button type="button" className="clear-search" onClick={() => setQuery("")}><Icon name="close" size={17} /></button>}
        </form>
        <button className="profile" aria-label="Profile">AM</button>
      </header>

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-heading">
          <div>
            <p>Explore</p>
            <h1>Madhya Pradesh</h1>
          </div>
          <button className="icon-button" aria-label="Close sidebar" onClick={() => setSidebarOpen(false)}><Icon name="close" /></button>
        </div>

        <div className="category-list" aria-label="Place categories">
          {categories.map((item) => (
            <button key={item.id} className={category === item.id ? "active" : ""} onClick={() => setCategory(item.id)}>
              <Icon name={item.icon} size={18} />
              {item.label}
            </button>
          ))}
        </div>

        <div className="results-header"><span>{visiblePlaces.length} places</span><button>Popular <span>⌄</span></button></div>
        <div className="place-list">
          {visiblePlaces.map((place) => (
            <button className={`place-card ${selected?.name === place.name ? "selected" : ""}`} key={place.name} onClick={() => {
              setSelected(place);
              mapRef.current?.setView([place.lat, place.lng], 16);
            }}>
              <span className="place-index">{place.category === "park" ? "P" : place.category === "coffee" ? "C" : place.category === "hotel" ? "H" : "F"}</span>
              <span><strong>{place.name}</strong><small>{place.detail}</small></span>
              <span className="arrow">›</span>
            </button>
          ))}
        </div>
      </aside>

      <section className="map-wrap" aria-label="Interactive map">
        <div ref={mapNode} className="map" />
        <div className="map-controls">
          <button onClick={() => zoom(1)} aria-label="Zoom in"><Icon name="plus" /></button>
          <button onClick={() => zoom(-1)} aria-label="Zoom out"><Icon name="minus" /></button>
        </div>
        <button className="locate" onClick={locateMe} aria-label="Find my location"><Icon name="locate" /></button>

        {selected && (
          <div className="place-popup">
            <button className="popup-close" onClick={() => setSelected(null)} aria-label="Close"><Icon name="close" size={16} /></button>
            <span className="popup-eyebrow">Selected place</span>
            <h2>{selected.name}</h2>
            <p>{selected.detail}</p>
            <button className="route-button" onClick={showRoute}><Icon name="route" size={18} /> Directions</button>
          </div>
        )}
        {searching && <div className="loading">Searching…</div>}
      </section>
    </main>
  );
}

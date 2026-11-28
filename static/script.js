const BINTAN_CENTER = [104.5, 1.1]; // MapLibre format: [lng, lat]
const MAP_2D_VIEW = { center: BINTAN_CENTER, zoom: 10, pitch: 0, bearing: 0 };
const MAP_3D_VIEW = { pitch: 68, bearing: -30 };
const ROUTE_SOURCE_ID = "route-source";
const ROUTE_LINE_ID = "route-line";
const ROUTE_SHADOW_ID = "route-line-shadow";

// Layer percobaan 3D untuk Peta Bintan.
// Tahap Nongsa:
// 1) GeoJSON 3D: memakai fill-extrusion dari data polygon per kategori.
// 2) GLB 3D: memakai custom layer MapLibre + Three.js per kategori.
const TRIAL_3D_CENTER = [104.0965, 1.1879]; // fokus demo: Kecamatan Nongsa, Batam
const TRIAL_GEOJSON_SOURCE_ID = "trial-bintan-geojson-3d-source";
const TRIAL_GEOJSON_DATA_URL = "/static/data/nongsa-demo-3d-destinations.geojson";
const TRIAL_GLB_NORMALIZE_MODEL = true; // true agar model demo/model eksternal otomatis terlihat
const dracoLoader = new THREE.DRACOLoader();
dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');

const loader = new THREE.GLTFLoader();
loader.setDRACOLoader(dracoLoader);

const NONGSA_TRIAL_CATEGORIES = {
  hotel: {
    label: "Hotel",
    layerId: "trial-nongsa-3d-hotel-layer",
    outlineId: "trial-nongsa-3d-hotel-outline",
    labelId: "trial-nongsa-3d-hotel-label",
    glbLayerId: "trial-nongsa-glb-hotel-layer",
    glbUrl: "/static/models/nongsa-hotel-demo.glb",
    color: "#f59e0b",
    activeClass: "bg-amber-600",
    center: [104.0938, 1.1902],
    glbOrigin: [104.0938, 1.1902],
    glbAltitude: 0,
    glbScale: 95,
    glbRotation: [Math.PI / 2, 0, 0],
    glbModels: [
      {
        label: "Hotel 1",
        layerId: "trial-nongsa-glb-hotel-1-layer",
        url: "/static/models/Hitem3d-1782980550159.glb",
        origin: [104.0938, 1.1902],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Hotel 2",
        layerId: "trial-nongsa-glb-hotel-2-layer",
        url: "/static/models/Hitem3d-1782981611188.glb",
        origin: [104.0951, 1.1909],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Hotel 3",
        layerId: "trial-nongsa-glb-hotel-3-layer",
        url: "/static/models/Meshy_AI_Batam_View_Beach_Reso_0703061026_texture.glb",
        origin: [104.0951, 1.1920],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Hotel 4",
        layerId: "trial-nongsa-glb-hotel-4-layer",
        url: "/static/models/Meshy_AI_Montigo_Resorts_Exter_0703061045_texture.glb",
        origin: [104.0970, 1.1900],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Hotel 5",
        layerId: "trial-nongsa-glb-hotel-5-layer",
        url: "/static/models/Meshy_AI_Wavy_Facade_Apartment_0703061533_texture.glb",
        origin: [104.0950, 1.1880],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Hotel 6",
        layerId: "trial-nongsa-glb-hotel-6-layer",
        url: "/static/models/Meshy_AI_MTC_Inn_Facade_0703101028_texture.glb",
        origin: [104.0940, 1.1899],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Hotel 7",
        layerId: "trial-nongsa-glb-hotel-7-layer",
        url: "/static/models/Hitem3d-1783074230811.glb",
        origin: [104.0950, 1.1899],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Hotel 8",
        layerId: "trial-nongsa-glb-hotel-8-layer",
        url: "/static/models/Meshy_AI_MTC_Inn_Facade_0703101028_texture.glb",
        origin: [104.0960, 1.1870],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Hotel 9",
        layerId: "trial-nongsa-glb-hotel-9-layer",
        url: "/static/models/Hitem3d-1783074230811.glb",
        origin: [104.0950, 1.1870],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Hotel 10",
        layerId: "trial-nongsa-glb-hotel-10-layer",
        url: "/static/models/Meshy_AI_Rainbow_Facade_Hospit_0703040422_generate.glb",
        origin: [104.900, 1.1856],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
    ],
  },
  rumah_sakit: {
    label: "Rumah Sakit",
    layerId: "trial-nongsa-3d-rumah-sakit-layer",
    outlineId: "trial-nongsa-3d-rumah-sakit-outline",
    labelId: "trial-nongsa-3d-rumah-sakit-label",
    glbLayerId: "trial-nongsa-glb-rumah-sakit-layer",
    glbUrl: "/static/models/nongsa-hospital-demo.glb",
    color: "#e11d48",
    activeClass: "bg-rose-600",
    center: [104.1035, 1.1848],
    glbOrigin: [104.1035, 1.1848],
    glbAltitude: 0,
    glbScale: 90,
    glbRotation: [Math.PI / 2, 0, 0],
    glbModels: [
      {
        label: "Rumah Sakit 1",
        layerId: "trial-nongsa-glb-rumah-sakit-1-layer",
        url: "/static/models/Meshy_AI_R_S_Bhayangkara_Bata_0703035546_texture.glb",
        origin: [104.1035, 1.1848],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Rumah Sakit 2",
        layerId: "trial-nongsa-glb-rumah-sakit-2-layer",
        url: "/static/models/Meshy_AI_Rainbow_Facade_Hospit_0703040422_generate.glb",
        origin: [104.1048, 1.1856],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Rumah Sakit 3",
        layerId: "trial-nongsa-glb-rumah-sakit-3-layer",
        url: "/static/models/Meshy_AI_RS_AWAL_PROS_Office_B_0703042041_texture.glb",
        origin: [104.1055, 1.1856],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Rumah Sakit 4",
        layerId: "trial-nongsa-glb-rumah-sakit-4-layer",
        url: "/static/models/Meshy_AI_Rumah_Sakit_Jasmine_0703041301_texture.glb",
        origin: [104.1068, 1.1856],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Rumah Sakit 5",
        layerId: "trial-nongsa-glb-rumah-sakit-5-layer",
        url: "/static/models/Meshy_AI_Blue_Sky_Over_Modern__0703041546_texture.glb",
        origin: [104.1048, 1.1830],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Rumah Sakit 6",
        layerId: "trial-nongsa-glb-rumah-sakit-6-layer",
        url: "/static/models/Meshy_AI_Rumah_Sakit_Jasmine_0703041301_texture.glb",
        origin: [104.1068, 1.1860],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Rumah Sakit 7",
        layerId: "trial-nongsa-glb-rumah-sakit-7-layer",
        url: "/static/models/Meshy_AI_RS_AWAL_PROS_Office_B_0703042041_texture.glb",
        origin: [104.1040, 1.1870],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Rumah Sakit 8",
        layerId: "trial-nongsa-glb-rumah-sakit-8-layer",
        url: "/static/models/Meshy_AI_RS_AWAL_PROS_Office_B_0703042041_texture.glb",
        origin: [104.1040, 1.1850],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Rumah Sakit 9",
        layerId: "trial-nongsa-glb-rumah-sakit-9-layer",
        url: "/static/models/Meshy_AI_R_S_Bhayangkara_Bata_0703035546_texture.glb",
        origin: [104.1050, 1.1848],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
    ],
  },
  restoran: {
    label: "Restoran",
    layerId: "trial-nongsa-3d-restoran-layer",
    outlineId: "trial-nongsa-3d-restoran-outline",
    labelId: "trial-nongsa-3d-restoran-label",
    glbLayerId: "trial-nongsa-glb-restoran-layer",
    glbUrl: "/static/models/nongsa-restaurant-demo.glb",
    color: "#10b981",
    activeClass: "bg-emerald-600",
    center: [104.0869, 1.1972],
    glbOrigin: [104.0869, 1.1972],
    glbAltitude: 0,
    glbScale: 75,
    glbRotation: [Math.PI / 2, 0, 0],
    glbModels: [
      {
        label: "Restoran 1",
        layerId: "trial-nongsa-glb-restoran-1-layer",
        url: "/static/models/Hitem3d-1782983227352.glb",
        origin: [104.0869, 1.1920],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Restoran 2",
        layerId: "trial-nongsa-glb-restoran-2-layer",
        url: "/static/models/Meshy_AI_Roadside_Snack_Stand__0703032220_texture.glb",
        origin: [104.0882, 1.1920],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Restoran 3",
        layerId: "trial-nongsa-glb-restoran-3-layer",
        url: "/static/models/Meshy_AI_Batam_Steak_House_Ext_0703042532_texture.glb",
        origin: [104.0896, 1.1920],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Restoran 4",
        layerId: "trial-nongsa-glb-restoran-4-layer",
        url: "/static/models/Meshy_AI_Pusako_Lintau_Eatery_0703043842_texture.glb",
        origin: [104.0910, 1.1920],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Restoran 5",
        layerId: "trial-nongsa-glb-restoran-5-layer",
        url: "/static/models/Meshy_AI_Sunset_Bar_0703060603_texture.glb",
        origin: [104.0920, 1.1920],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Restoran 6",
        layerId: "trial-nongsa-glb-restoran-6-layer",
        url: "/static/models/Meshy_AI_RM_Cirebon_Sekupang_B_0703075637_texture.glb",
        origin: [104.0900, 1.1880],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Restoran 7",
        layerId: "trial-nongsa-glb-restoran-7-layer",
        url: "/static/models/Meshy_AI_RM_SUNDA_IBU_JOKO_0703075626_texture.glb",
        origin: [104.0900, 1.1890],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Restoran 8",
        layerId: "trial-nongsa-glb-restoran-8-layer",
        url: "/static/models/Meshy_AI_Sand_Restaurant_Exter_0703075533_texture.glb",
        origin: [104.0910, 1.1890],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Restoran 9",
        layerId: "trial-nongsa-glb-restoran-9-layer",
        url: "/static/models/Meshy_AI_Red_Roof_Market_Hall_0703095002_texture.glb",
        origin: [104.0900, 1.1950],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
      {
        label: "Restoran 10",
        layerId: "trial-nongsa-glb-restoran-10-layer",
        url: "/static/models/Meshy_AI_Sea_Breeze_Snack_Shac_0703095347_texture.glb",
        origin: [104.0910, 1.1900],
        altitude: 0,
        scale: 50,
        rotation: [Math.PI / 2, 0, 0],
      },
    ],
  },
};

const NONGSA_LAYER_DROPDOWN_META = {
  all: {
    label: "All",
    menuLabel: "All",
    icon: "fa-solid fa-layer-group",
    iconColor: "text-sky-600",
  },
  hotel: {
    label: "Hotel",
    menuLabel: "Layer Hotel",
    icon: "fa-solid fa-hotel",
    iconColor: "text-amber-600",
  },
  rumah_sakit: {
    label: "Rumah Sakit",
    menuLabel: "Layer Rumah Sakit",
    icon: "fa-solid fa-hospital",
    iconColor: "text-rose-600",
  },
  restoran: {
    label: "Restoran",
    menuLabel: "Layer Restoran",
    icon: "fa-solid fa-utensils",
    iconColor: "text-emerald-600",
  },
};
const map = new maplibregl.Map({
  container: "map",
  style: "https://tiles.openfreemap.org/styles/bright",
  center: BINTAN_CENTER,
  zoom: 10,
  pitch: 0,
  bearing: 0,
  canvasContextAttributes: { antialias: true },
});

map.addControl(
  new maplibregl.NavigationControl({
    visualizePitch: true,
    showZoom: true,
    showCompass: true,
  }),
  "top-right"
);

let destinationMarkers = [];
let userMarker = null;
let routeMarkers = [];
let customMapMarkers = [];

// Kalender Event Bintan
let calendarEvents = [];
let calendarEventsLoaded = false;
let eventCalendarCursor = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let selectedEventDate = null;
let eventMapMarker = null;

let trialGeoJSON3DLayerReady = false;
let isTrialGeoJSON3DVisible = false;
let trialGLB3DLayerReady = false;
let isTrialGLB3DVisible = false;
let trialGLBModelLoaded = {};
let trialGLBLoadErrors = {};
let trialGLBModelSceneCache = {};
let trialGLBModelPending = {};
let trialGLBCategoryLayerReady = {};
let activeNongsa3DCategory = "all";
let trial3DNameMarkers = [];
const SHOW_TRIAL_3D_NAME_POPUPS = false;



function getFirstLabelLayerId() {
  const layers = map.getStyle().layers || [];
  const labelLayer = layers.find((layer) => layer.type === "symbol" && layer.layout && layer.layout["text-field"]);
  return labelLayer ? labelLayer.id : undefined;
}

function getRoutePadding() {
  return window.innerWidth >= 768
    ? { top: 100, bottom: 100, left: 420, right: 90 }
    : { top: 120, bottom: 130, left: 55, right: 55 };
}

function fitRouteBounds(routeCoordinates, options = {}) {
  if (!routeCoordinates || routeCoordinates.length === 0) return;

  const bounds = new maplibregl.LngLatBounds();
  routeCoordinates.forEach((coord) => bounds.extend(coord));

  if (!bounds.isEmpty()) {
    map.fitBounds(bounds, {
      padding: getRoutePadding(),
      maxZoom: options.maxZoom || 13.8,
      duration: options.duration || 1100,
    });
  }
}

function resetPickMapButtons() {
  document.querySelectorAll(".btn-pick-map").forEach((btn) => {
    btn.textContent = "📍";
    btn.classList.remove("bg-blue-800");
    btn.classList.add("bg-brand-blue");
  });
}

function clearDestinationMarkers() {
  destinationMarkers.forEach((marker) => marker.remove());
  destinationMarkers = [];
}

function clearRouteMarkers() {
  routeMarkers.forEach((marker) => marker.remove());
  routeMarkers = [];
}

function clearCustomMapMarkers() {
  customMapMarkers.forEach((marker) => marker.remove());
  customMapMarkers = [];
}

function removeRouteLayer() {
  if (map.getLayer(ROUTE_LINE_ID)) map.removeLayer(ROUTE_LINE_ID);
  if (map.getLayer(ROUTE_SHADOW_ID)) map.removeLayer(ROUTE_SHADOW_ID);
  if (map.getSource(ROUTE_SOURCE_ID)) map.removeSource(ROUTE_SOURCE_ID);
}

function createMarkerElement(kategori = "default") {
  let iconClass = "fa-location-dot";
  let bgColor = "bg-gray-500";

  if (kategori === "pantai") {
    iconClass = "fa-umbrella-beach";
    bgColor = "bg-blue-500";
  } else if (kategori === "alam") {
    iconClass = "fa-tree";
    bgColor = "bg-emerald-500";
  } else if (kategori === "budaya") {
    iconClass = "fa-monument";
    bgColor = "bg-amber-500";
  } else if (kategori === "kuliner") {
    iconClass = "fa-utensils";
    bgColor = "bg-rose-500";
  } else if (kategori === "hotel") {
    iconClass = "fa-hotel";
    bgColor = "bg-indigo-500";
  } else if (kategori === "restaurant") {
    iconClass = "fa-utensils";
    bgColor = "bg-rose-500";
  } else if (kategori === "desa_wisata") {
    iconClass = "fa-house-chimney";
    bgColor = "bg-emerald-600";
  } else if (kategori === "eco_label") {
    iconClass = "fa-leaf";
    bgColor = "bg-green-500";
  } else if (kategori === "spa") {
    iconClass = "fa-spa";
    bgColor = "bg-pink-500";
  } else if (kategori === "massage") {
    iconClass = "fa-hand-holding-heart";
    bgColor = "bg-purple-500";
  } else if (kategori === "sport") {
    iconClass = "fa-person-running";
    bgColor = "bg-orange-500";
  } else if (kategori === "shopping") {
    iconClass = "fa-bag-shopping";
    bgColor = "bg-sky-500";
  } else if (kategori === "eco_park") {
    iconClass = "fa-tree";
    bgColor = "bg-lime-600";
  }

  const element = document.createElement("div");
  element.className = "custom-maplibre-marker";
  element.innerHTML = `
    <div class="flex items-center justify-center w-8 h-8 ${bgColor} text-white rounded-full shadow-md border-2 border-white transform transition-transform hover:scale-110 cursor-pointer">
      <i class="fa-solid ${iconClass} text-sm"></i>
    </div>
  `;
  return element;
}

function createUserMarkerElement() {
  const element = document.createElement("div");
  element.className = "custom-user-marker";
  element.innerHTML = '<div class="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-[0_0_0_4px_rgba(59,130,246,0.3)] animate-pulse"></div>';
  return element;
}

function createRouteMarkerElement(index) {
  const label = index === 0 ? "Titik Mulai" : `Destinasi ${index}`;
  const bgColor = index === 0 ? "bg-emerald-600" : "bg-brand-blue";
  const iconClass = index === 0 ? "fa-flag-checkered" : "fa-location-dot";

  const element = document.createElement("div");
  element.className = "custom-route-marker";
  element.innerHTML = `
    <div class="relative cursor-pointer">
      <div class="flex items-center justify-center w-8 h-8 ${bgColor} text-white rounded-full shadow-md border-2 border-white z-10 relative">
        <i class="fa-solid ${iconClass} text-sm"></i>
      </div>
      <div class="absolute top-8 left-1/2 transform -translate-x-1/2 ${bgColor} text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-md whitespace-nowrap border border-white z-20">
        ${label}
      </div>
    </div>
  `;
  return element;
}

function setInputFromLocation(input, name, lat, lng) {
  input.value = name;
  input.dataset.lat = lat;
  input.dataset.lng = lng;
}

function fitToLocations(locations) {
  if (!locations || locations.length === 0) return;

  const bounds = new maplibregl.LngLatBounds();
  locations.forEach((loc) => bounds.extend([loc.lng, loc.lat]));

  if (!bounds.isEmpty()) {
    map.fitBounds(bounds, {
      padding: 50,
      maxZoom: 14,
      duration: 1000,
    });
  }
}

function tampilkanDiPeta(dataLokasi) {
  clearDestinationMarkers();

  if (!dataLokasi || dataLokasi.length === 0) {
    alert("Tidak ada destinasi yang cocok dengan filter atau pencarian Anda.");
    return;
  }

  const unsplashFallbacks = [
    "https://images.unsplash.com/photo-1540202404-b7111422ee51?w=400&h=200&fit=crop",
    "https://images.unsplash.com/photo-1498623116890-37e912163d5d?w=400&h=200&fit=crop",
    "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=400&h=200&fit=crop",
    "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&h=200&fit=crop",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=200&fit=crop",
  ];

  dataLokasi.forEach((loc) => {
    const fallbackIndex = loc.id.charCodeAt(loc.id.length - 1) % unsplashFallbacks.length;
    const fallbackImage = unsplashFallbacks[fallbackIndex];

    let imgUrl = loc.gambar;
    if (!imgUrl || imgUrl === "None" || imgUrl.trim() === "") {
      imgUrl = fallbackImage;
    }

    let colorBadge = "bg-gray-500";
    if (loc.kategori === "pantai") colorBadge = "bg-blue-500";
    else if (loc.kategori === "hotel") colorBadge = "bg-indigo-500";
    else if (loc.kategori === "alam") colorBadge = "bg-emerald-500";
    else if (loc.kategori === "budaya") colorBadge = "bg-amber-500";
    else if (loc.kategori === "kuliner") colorBadge = "bg-rose-500";
    else if (loc.kategori === "restaurant") colorBadge = "bg-rose-500";
    else if (loc.kategori === "desa_wisata") colorBadge = "bg-emerald-600";
    else if (loc.kategori === "eco_label") colorBadge = "bg-green-500";
    else if (loc.kategori === "spa") colorBadge = "bg-pink-500";
    else if (loc.kategori === "massage") colorBadge = "bg-purple-500";
    else if (loc.kategori === "sport") colorBadge = "bg-orange-500";
    else if (loc.kategori === "shopping") colorBadge = "bg-sky-500";
    else if (loc.kategori === "eco_park") colorBadge = "bg-lime-600";

    const popupContent = `
      <div class="w-full flex flex-col">
        <img src="${imgUrl}" alt="${loc.nama}" onerror="this.onerror=null; this.src='${fallbackImage}';" class="w-full h-32 object-cover bg-slate-200">
        <div class="p-4 flex flex-col">
          <h3 class="font-bold text-base text-gray-800 leading-tight">${loc.nama}</h3>
          <div class="flex gap-2 mt-2">
            <span class="text-[10px] font-bold uppercase tracking-wider text-white ${colorBadge} px-2 py-0.5 rounded-full">${loc.kategori}</span>
            <span class="text-[10px] font-bold uppercase tracking-wider text-white bg-slate-600 px-2 py-0.5 rounded-full">Rp ${loc.harga > 0 ? loc.harga / 1000 + "k" : "Gratis"}</span>
          </div>
          <div class="mt-3 text-sm text-gray-600 flex items-center gap-2">
            <i class="fa-solid fa-people-group w-4 text-center"></i>
            <span>Status: <b class="text-gray-800">${loc.keramaian}</b></span>
          </div>
          ${loc.info_live
            ? `
              <div class="mt-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded px-2.5 py-1.5 flex items-center gap-1.5 w-max">
                <i class="fa-solid fa-satellite-dish animate-pulse"></i>
                <span>Live: ${loc.info_live}</span>
              </div>
            `
            : ""
          }
          <button onclick="saveToItinerary('${loc.id}')" class="mt-4 block w-full text-center bg-white border border-brand-teal text-brand-teal hover:bg-teal-50 font-bold py-2.5 rounded-lg transition-colors text-sm shadow-sm">
            <i class="fa-regular fa-heart mr-1.5"></i> Simpan ke Rencana
          </button>
          <button onclick="window.showDescription('${loc.id}')" class="mt-2 block w-full text-center bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold py-2.5 rounded-lg transition-colors text-sm shadow-sm">
            <i class="fa-solid fa-circle-info mr-1.5"></i> Lihat Deskripsi
          </button>
          <a href="https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}" target="_blank" class="mt-2 block w-full text-center bg-brand-blue hover:bg-blue-600 !text-white font-semibold py-2.5 rounded-lg transition-colors text-sm shadow-sm">
            <i class="fa-solid fa-location-arrow mr-1.5"></i> Arahkan Rute
          </a>
        </div>
      </div>
    `;

    const markerElement = createMarkerElement(loc.kategori);
    const popup = new maplibregl.Popup({ offset: 24, maxWidth: "280px" }).setHTML(popupContent);

    const marker = new maplibregl.Marker({ element: markerElement, anchor: "center" })
      .setLngLat([loc.lng, loc.lat])
      .setPopup(popup)
      .addTo(map);

    markerElement.addEventListener(
      "click",
      (event) => {
        if (window.selectingMapTarget) {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();

          setInputFromLocation(window.selectingMapTarget, loc.nama, loc.lat, loc.lng);
          resetPickMapButtons();
          window.selectingMapTarget = null;
          popup.remove();
        }
      },
      true
    );

    destinationMarkers.push(marker);
  });

  fitToLocations(dataLokasi);
}

async function fetchDestinasi() {
  const selectedKategori = document.getElementById("kategori").value;
  const inputBudget = document.getElementById("budget").value;
  const keramaianChecked = document.querySelector('input[name="keramaian"]:checked');
  const selectedKeramaian = keramaianChecked ? keramaianChecked.value : "Sangat Sepi";
  const searchKeyword = document.getElementById("search-input").value.toLowerCase();

  const btnText = document.getElementById("btn-text");
  const btnSpin = document.getElementById("btn-spin");
  const applyBtn = document.getElementById("apply-filter");
  const mapLoading = document.getElementById("map-loading");

  let apiUrl = "/api/search";
  if (
    window.location.href.startsWith("blob:") ||
    window.location.protocol === "file:" ||
    (window.location.hostname !== "127.0.0.1" && window.location.hostname !== "localhost")
  ) {
    apiUrl = "http://127.0.0.1:5000/api/search";
  }

  btnText.textContent = "Menganalisis API...";
  btnSpin.classList.remove("hidden");
  applyBtn.disabled = true;
  applyBtn.classList.add("cursor-wait", "opacity-90");
  mapLoading.classList.replace("hidden", "flex");

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kategori: selectedKategori,
        budget: inputBudget ? parseInt(inputBudget) : null,
        keramaian: selectedKeramaian,
      }),
    });

    if (!response.ok) throw new Error("Gagal mengambil data dari server");

    const data = await response.json();
    let filteredData = data.destinasi;

    if (searchKeyword.trim() !== "") {
      filteredData = filteredData.filter((loc) => loc.nama.toLowerCase().includes(searchKeyword));
    }

    window.currentDestinations = filteredData;
    tampilkanDiPeta(filteredData);

    if (typeof window.updateRouteDestinations === "function") {
      window.updateRouteDestinations(filteredData);
    }
  } catch (error) {
    console.error("Terjadi kesalahan:", error);
  } finally {
    btnText.textContent = "Cari Destinasi";
    btnSpin.classList.add("hidden");
    applyBtn.disabled = false;
    applyBtn.classList.remove("cursor-wait", "opacity-90");
    mapLoading.classList.replace("flex", "hidden");
  }
}

async function loadItinerary() {
  try {
    const response = await fetch("/api/itinerary/list");
    const data = await response.json();

    const listContainer = document.getElementById("itinerary-list");
    const emptyState = document.getElementById("itinerary-empty");
    const countBadge = document.getElementById("itinerary-count");

    const items = listContainer.querySelectorAll(".itinerary-item");
    items.forEach((el) => el.remove());

    countBadge.textContent = data.length;

    if (data.length === 0) {
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");

    data.forEach((item) => {
      const div = document.createElement("div");
      div.className = "itinerary-item bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center gap-3 group animate-[fadeIn_0.3s_ease-out]";
      div.innerHTML = `
        <div class="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-brand-blue shadow-sm shrink-0">
          <i class="fa-solid fa-location-dot"></i>
        </div>
        <div class="flex-1 min-w-0">
          <h4 class="text-xs font-bold text-slate-800 truncate">${item.nama}</h4>
          <p class="text-[10px] text-slate-500 capitalize">${item.kategori}</p>
        </div>
        <button onclick="removeFromItinerary(${item.itinerary_id})" class="text-slate-300 hover:text-rose-500 p-1.5 transition-colors" title="Hapus">
          <i class="fa-solid fa-trash-can text-xs"></i>
        </button>
      `;
      listContainer.appendChild(div);
    });
  } catch (err) {
    console.error("Gagal memuat itinerary", err);
  }
}

async function saveToItinerary(destId) {
  try {
    const response = await fetch("/api/itinerary/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ destinasi_id: destId }),
    });
    const res = await response.json();
    if (response.ok) {
      alert(res.pesan);
      loadItinerary();
    } else {
      alert(res.pesan);
    }
  } catch (err) {
    alert("Gagal menyimpan rencana.");
  }
}

async function removeFromItinerary(id) {
  if (!confirm("Hapus destinasi ini dari rencana perjalanan Anda?")) return;
  try {
    const response = await fetch(`/api/itinerary/remove/${id}`, { method: "DELETE" });
    if (response.ok) loadItinerary();
  } catch (err) {
    alert("Gagal menghapus.");
  }
}

window.showDescription = function (locId) {
  if (!window.currentDestinations) return;
  const loc = window.currentDestinations.find((d) => d.id === locId);
  if (!loc) return;

  const panel = document.getElementById("description-panel");
  const title = document.getElementById("desc-title");
  const content = document.getElementById("desc-content");

  title.textContent = loc.nama;
  content.textContent = loc.deskripsi || "Belum ada deskripsi untuk tempat wisata ini.";

  panel.classList.remove("opacity-0", "translate-y-4", "md:translate-x-4", "pointer-events-none");
  panel.classList.add("opacity-100", "translate-y-0", "md:translate-x-0");
};

window.closeDescription = function () {
  const panel = document.getElementById("description-panel");
  panel.classList.remove("opacity-100", "translate-y-0", "md:translate-x-0");
  panel.classList.add("opacity-0", "translate-y-4", "md:translate-x-4", "pointer-events-none");
};

function extractLatLng(input) {
  const val = input.value.trim();
  if (!val) return null;

  if (input.dataset.lat && input.dataset.lng) {
    return {
      lat: parseFloat(input.dataset.lat),
      lng: parseFloat(input.dataset.lng),
    };
  }

  if (window.currentDestinations) {
    const dest = window.currentDestinations.find((d) => d.nama.toLowerCase() === val.toLowerCase());
    if (dest) {
      return { lat: dest.lat, lng: dest.lng };
    }
  }

  return null;
}

function sortWaypointsByNearest(startPoint, destinationPoints) {
  const sortedWaypoints = [startPoint];
  let currentPoint = startPoint;
  const unvisitedDests = [...destinationPoints];

  while (unvisitedDests.length > 0) {
    let nearestIdx = 0;
    let minDistance = Infinity;

    for (let i = 0; i < unvisitedDests.length; i++) {
      const destPoint = unvisitedDests[i];
      const from = turf.point([currentPoint.lng, currentPoint.lat]);
      const to = turf.point([destPoint.lng, destPoint.lat]);
      const distance = turf.distance(from, to, { units: "kilometers" });

      if (distance < minDistance) {
        minDistance = distance;
        nearestIdx = i;
      }
    }

    const nearestDest = unvisitedDests.splice(nearestIdx, 1)[0];
    sortedWaypoints.push(nearestDest);
    currentPoint = nearestDest;
  }

  return sortedWaypoints;
}

function drawRouteOnMap(routeGeoJSON) {
  const routeFeature = {
    type: "Feature",
    properties: {},
    geometry: routeGeoJSON,
  };

  removeRouteLayer();

  map.addSource(ROUTE_SOURCE_ID, {
    type: "geojson",
    data: routeFeature,
  });

  map.addLayer({
    id: ROUTE_SHADOW_ID,
    type: "line",
    source: ROUTE_SOURCE_ID,
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#ffffff",
      "line-opacity": 0.9,
      "line-width": ["interpolate", ["linear"], ["zoom"], 8, 7, 12, 10, 16, 14],
    },
  });

  map.addLayer({
    id: ROUTE_LINE_ID,
    type: "line",
    source: ROUTE_SOURCE_ID,
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#0f766e",
      "line-opacity": 0.96,
      "line-width": ["interpolate", ["linear"], ["zoom"], 8, 4, 12, 6, 16, 9],
    },
  });
}

function drawRouteMarkers(waypoints) {
  clearRouteMarkers();

  waypoints.forEach((point, index) => {
    const marker = new maplibregl.Marker({
      element: createRouteMarkerElement(index),
      anchor: "center",
    })
      .setLngLat([point.lng, point.lat])
      .addTo(map);

    routeMarkers.push(marker);
  });
}

function resetMapTo2D() {
  map.easeTo({
    center: MAP_2D_VIEW.center,
    zoom: MAP_2D_VIEW.zoom,
    pitch: MAP_2D_VIEW.pitch,
    bearing: MAP_2D_VIEW.bearing,
    duration: 1100,
    essential: true,
  });
}

function renderRouteSummary(route) {
  const summaryContainer = document.getElementById("route-summary");
  if (!summaryContainer) return;

  const legs = route.legs && route.legs.length > 0
    ? route.legs
    : [{ distance: route.distance, duration: route.duration }];

  let html = '<h4 class="text-xs font-bold text-emerald-800 mb-3 border-b border-emerald-200 pb-1.5"><i class="fa-solid fa-clipboard-list mr-1"></i> Rincian Perjalanan</h4><div class="space-y-3">';
  let totalD = 0;
  let totalT = 0;

  legs.forEach((leg, index) => {
    const dKm = (leg.distance / 1000).toFixed(1);
    const tMin = Math.round(leg.duration / 60);
    const tStr = tMin > 60 ? `${Math.floor(tMin / 60)}j ${tMin % 60}m` : `${tMin}m`;

    totalD += leg.distance;
    totalT += leg.duration;

    const fromLabel = index === 0 ? "Mulai" : `Dest. ${index}`;
    const toLabel = `Dest. ${index + 1}`;

    html += `
      <div class="flex justify-between items-center text-xs">
        <span class="font-semibold text-slate-700">${fromLabel} <i class="fa-solid fa-arrow-right text-[10px] mx-1 text-slate-400"></i> ${toLabel}</span>
        <div class="text-emerald-700 font-bold flex gap-2">
          <span title="Jarak"><i class="fa-solid fa-road"></i> ${dKm}km</span>
          <span title="Waktu"><i class="fa-solid fa-clock"></i> ${tStr}</span>
        </div>
      </div>
    `;
  });

  const totDkm = (totalD / 1000).toFixed(1);
  const totTmin = Math.round(totalT / 60);
  const totTstr = totTmin > 60 ? `${Math.floor(totTmin / 60)} jam ${totTmin % 60} mnt` : `${totTmin} mnt`;

  html += `</div>
    <div class="mt-3 pt-2 border-t border-emerald-200 flex justify-between items-center text-sm font-bold text-emerald-900">
      <span>Total Akhir</span>
      <div class="flex gap-3">
        <span>${totDkm} km</span>
        <span>${totTstr}</span>
      </div>
    </div>
  `;

  summaryContainer.innerHTML = html;
  summaryContainer.classList.remove("hidden");
}

async function generateRoute() {
  const startInput = document.getElementById("route-start-input");
  const destInputs = document.querySelectorAll(".route-dest-input");
  const btnGenerateRoute = document.getElementById("btn-generate-route");

  const startPoint = extractLatLng(startInput);
  if (!startPoint) {
    alert("Silakan isi Titik Awal yang valid (dari list atau peta).");
    return;
  }

  const destinationPoints = [];
  destInputs.forEach((input) => {
    const pt = extractLatLng(input);
    if (pt) destinationPoints.push(pt);
  });

  if (destinationPoints.length === 0) {
    alert("Silakan isi minimal 1 destinasi wisata yang valid.");
    return;
  }

  const originalButtonHTML = btnGenerateRoute.innerHTML;
  btnGenerateRoute.disabled = true;
  btnGenerateRoute.classList.add("opacity-80", "cursor-wait");
  btnGenerateRoute.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> Menghitung Rute...';

  try {
    const sortedWaypoints = sortWaypointsByNearest(startPoint, destinationPoints);
    const osrmCoordinates = sortedWaypoints.map((point) => `${point.lng},${point.lat}`).join(";");
    const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${osrmCoordinates}?overview=full&geometries=geojson&steps=false`;

    const response = await fetch(osrmUrl);
    if (!response.ok) throw new Error("Server rute tidak merespons.");

    const data = await response.json();
    if (data.code !== "Ok" || !data.routes || data.routes.length === 0) {
      throw new Error(data.message || "Rute tidak ditemukan.");
    }

    const route = data.routes[0];
    drawRouteOnMap(route.geometry);
    drawRouteMarkers(sortedWaypoints);
    renderRouteSummary(route);
    fitRouteBounds(route.geometry.coordinates, { duration: 1000, maxZoom: 13.8 });
  } catch (error) {
    console.error("Gagal menghitung rute:", error);
    alert("Gagal menghitung rute. Coba pilih titik yang berada di jalan utama atau cek koneksi internet.");
  } finally {
    btnGenerateRoute.disabled = false;
    btnGenerateRoute.classList.remove("opacity-80", "cursor-wait");
    btnGenerateRoute.innerHTML = originalButtonHTML;
  }
}


const EVENT_MONTH_NAMES = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

function eventDateFromIso(value) {
  if (!value) return null;
  const parts = String(value).split("-").map(Number);
  if (parts.length !== 3 || parts.some((part) => Number.isNaN(part))) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function eventDateToIso(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function escapeEventHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function eventOccursOnDate(eventItem, isoDate) {
  const start = eventItem.tanggal_mulai;
  const end = eventItem.tanggal_selesai || start;
  return Boolean(start && isoDate >= start && isoDate <= end);
}

function formatEventDateLong(isoDate) {
  const date = eventDateFromIso(isoDate);
  if (!date) return "Tanggal belum ditentukan";
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatEventDateRange(eventItem) {
  const start = eventDateFromIso(eventItem.tanggal_mulai);
  const end = eventDateFromIso(eventItem.tanggal_selesai || eventItem.tanggal_mulai);
  if (!start || !end) return "Tanggal belum ditentukan";

  const formatFull = (date) => new Intl.DateTimeFormat("id-ID", {
    day: "numeric", month: "long", year: "numeric",
  }).format(date);

  if (eventDateToIso(start) === eventDateToIso(end)) return formatFull(start);
  if (start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth()) {
    return `${start.getDate()}–${formatFull(end)}`;
  }
  return `${formatFull(start)} – ${formatFull(end)}`;
}

function formatEventTime(eventItem) {
  if (!eventItem.waktu_mulai) return "Waktu belum ditentukan";
  if (eventItem.waktu_selesai) return `${eventItem.waktu_mulai}–${eventItem.waktu_selesai}`;
  return eventItem.waktu_mulai;
}

function getEventCategoryIcon(category) {
  const normalized = String(category || "").toLowerCase();
  if (normalized.includes("budaya")) return "fa-masks-theater";
  if (normalized.includes("olahraga")) return "fa-person-running";
  if (normalized.includes("kuliner")) return "fa-utensils";
  if (normalized.includes("pameran")) return "fa-store";
  if (normalized.includes("pariwisata")) return "fa-umbrella-beach";
  if (normalized.includes("hari")) return "fa-flag";
  return "fa-calendar-star";
}

function updateEventCalendarTitle() {
  const monthLabel = document.getElementById("event-calendar-month");
  if (monthLabel) {
    monthLabel.textContent = `${EVENT_MONTH_NAMES[eventCalendarCursor.getMonth()]} ${eventCalendarCursor.getFullYear()}`;
  }
}

function getCalendarEventsForDate(isoDate) {
  return calendarEvents.filter((item) => eventOccursOnDate(item, isoDate));
}

function renderEventCalendarGrid() {
  const grid = document.getElementById("event-calendar-grid");
  if (!grid) return;

  updateEventCalendarTitle();
  grid.innerHTML = "";

  const year = eventCalendarCursor.getFullYear();
  const month = eventCalendarCursor.getMonth();
  const firstDate = new Date(year, month, 1);
  const lastDate = new Date(year, month + 1, 0);
  const mondayFirstOffset = (firstDate.getDay() + 6) % 7;
  const todayIso = eventDateToIso(new Date());

  for (let index = 0; index < mondayFirstOffset; index += 1) {
    const spacer = document.createElement("div");
    spacer.className = "event-calendar-spacer";
    grid.appendChild(spacer);
  }

  for (let day = 1; day <= lastDate.getDate(); day += 1) {
    const date = new Date(year, month, day);
    const isoDate = eventDateToIso(date);
    const events = getCalendarEventsForDate(isoDate);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "event-calendar-day";
    button.dataset.date = isoDate;
    button.setAttribute("aria-label", `${formatEventDateLong(isoDate)}${events.length ? `, ${events.length} event` : ""}`);

    if (isoDate === todayIso) button.classList.add("event-calendar-today");
    if (isoDate === selectedEventDate) button.classList.add("event-calendar-selected");
    if (events.length) button.classList.add("event-calendar-has-event");

    const dots = events.length
      ? `<span class="event-calendar-dots">${Array.from({ length: Math.min(events.length, 3) }, () => "<i></i>").join("")}</span>`
      : "";

    button.innerHTML = `<span class="event-calendar-number">${day}</span>${dots}`;
    button.addEventListener("click", () => selectEventCalendarDate(isoDate));
    grid.appendChild(button);
  }
}

function renderEventList() {
  const list = document.getElementById("event-list");
  const selectedLabel = document.getElementById("event-selected-label");
  const subtitle = document.getElementById("event-list-subtitle");
  if (!list || !selectedLabel || !subtitle) return;

  const todayIso = eventDateToIso(new Date());
  let shownEvents = selectedEventDate ? getCalendarEventsForDate(selectedEventDate) : [];
  let showingUpcoming = false;

  selectedLabel.textContent = selectedEventDate ? formatEventDateLong(selectedEventDate) : "Event Mendatang";
  subtitle.textContent = shownEvents.length
    ? `${shownEvents.length} kegiatan berlangsung pada tanggal ini.`
    : "Tidak ada event pada tanggal yang dipilih.";

  if (!shownEvents.length) {
    shownEvents = calendarEvents
      .filter((item) => (item.tanggal_selesai || item.tanggal_mulai) >= todayIso)
      .slice(0, 6);
    showingUpcoming = true;
    if (shownEvents.length) {
      selectedLabel.textContent = "Event Mendatang";
      subtitle.textContent = "Berikut kegiatan terdekat yang sudah diterbitkan.";
    }
  }

  if (!shownEvents.length) {
    list.innerHTML = `
      <div class="event-list-empty">
        <i class="fa-regular fa-calendar-xmark"></i>
        <p>Belum ada event yang diterbitkan.</p>
        <span>Admin dapat menambahkan event melalui Dasbor Admin.</span>
      </div>`;
    return;
  }

  list.innerHTML = shownEvents.map((eventItem) => {
    const description = eventItem.deskripsi
      ? escapeEventHtml(eventItem.deskripsi)
      : "Informasi lengkap kegiatan akan diperbarui oleh pengelola.";
    const image = eventItem.gambar
      ? `<img src="${escapeEventHtml(eventItem.gambar)}" alt="${escapeEventHtml(eventItem.judul)}" class="event-card-image" onerror="this.closest('.event-card-media').classList.add('event-image-error');this.remove();">`
      : "";
    const mapButton = Number.isFinite(Number(eventItem.lat)) && Number.isFinite(Number(eventItem.lng))
      ? `<button type="button" class="btn-event-map" data-event-id="${eventItem.id}"><i class="fa-solid fa-location-dot"></i> Lihat di Peta</button>`
      : "";
    const infoLink = eventItem.link_informasi
      ? `<a href="${escapeEventHtml(eventItem.link_informasi)}" target="_blank" rel="noopener noreferrer" class="btn-event-info"><i class="fa-solid fa-arrow-up-right-from-square"></i> Info</a>`
      : "";

    return `
      <article class="event-card">
        <div class="event-card-media ${eventItem.gambar ? "" : "event-image-error"}">
          ${image}
          <span class="event-card-category"><i class="fa-solid ${getEventCategoryIcon(eventItem.kategori)}"></i>${escapeEventHtml(eventItem.kategori || "Event")}</span>
        </div>
        <div class="event-card-body">
          <h4>${escapeEventHtml(eventItem.judul)}</h4>
          <div class="event-card-meta">
            <span><i class="fa-regular fa-calendar"></i>${escapeEventHtml(formatEventDateRange(eventItem))}</span>
            <span><i class="fa-regular fa-clock"></i>${escapeEventHtml(formatEventTime(eventItem))}</span>
            <span><i class="fa-solid fa-location-dot"></i>${escapeEventHtml(eventItem.lokasi)}</span>
          </div>
          <p>${description}</p>
          <div class="event-card-actions">${mapButton}${infoLink}</div>
        </div>
      </article>`;
  }).join("");

  if (showingUpcoming) {
    subtitle.textContent = "Tanggal pilihan kosong, jadi sistem menampilkan kegiatan terdekat.";
  }
}

function selectEventCalendarDate(isoDate) {
  selectedEventDate = isoDate;
  const date = eventDateFromIso(isoDate);
  if (date && (date.getMonth() !== eventCalendarCursor.getMonth() || date.getFullYear() !== eventCalendarCursor.getFullYear())) {
    eventCalendarCursor = new Date(date.getFullYear(), date.getMonth(), 1);
  }
  renderEventCalendarGrid();
  renderEventList();
}

async function loadCalendarEvents(force = false) {
  if (calendarEventsLoaded && !force) return;

  const loading = document.getElementById("event-loading");
  const content = document.getElementById("event-modal-content");
  if (loading) loading.classList.remove("hidden");
  if (content) content.classList.add("hidden");

  try {
    const response = await fetch("/api/events", { headers: { Accept: "application/json" } });
    const result = await response.json();
    if (!response.ok) throw new Error(result.pesan || "Gagal memuat event.");

    calendarEvents = Array.isArray(result.events) ? result.events : [];
    calendarEvents.sort((a, b) => String(a.tanggal_mulai).localeCompare(String(b.tanggal_mulai)));
    calendarEventsLoaded = true;

    const totalLabel = document.getElementById("event-total-label");
    if (totalLabel) totalLabel.textContent = `${calendarEvents.length} event tersedia`;

    const todayIso = eventDateToIso(new Date());
    const eventToday = calendarEvents.find((item) => eventOccursOnDate(item, todayIso));
    const nextEvent = calendarEvents.find((item) => (item.tanggal_selesai || item.tanggal_mulai) >= todayIso);
    selectedEventDate = eventToday ? todayIso : (nextEvent?.tanggal_mulai || todayIso);
    const selectedDate = eventDateFromIso(selectedEventDate) || new Date();
    eventCalendarCursor = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
  } catch (error) {
    console.error("Kalender event error:", error);
    calendarEvents = [];
    calendarEventsLoaded = true;
    selectedEventDate = eventDateToIso(new Date());
    const list = document.getElementById("event-list");
    if (list) list.innerHTML = `<div class="event-list-empty"><i class="fa-solid fa-triangle-exclamation"></i><p>Kalender event belum dapat dimuat.</p><span>${escapeEventHtml(error.message)}</span></div>`;
  } finally {
    if (loading) loading.classList.add("hidden");
    if (content) {
      content.classList.remove("hidden");
      content.classList.add("grid");
    }
    renderEventCalendarGrid();
    renderEventList();
  }
}

async function openEventCalendar() {
  const modal = document.getElementById("event-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  await loadCalendarEvents();
}

function closeEventCalendar() {
  const modal = document.getElementById("event-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function focusEventOnMap(eventId) {
  const eventItem = calendarEvents.find((item) => Number(item.id) === Number(eventId));
  if (!eventItem || !Number.isFinite(Number(eventItem.lat)) || !Number.isFinite(Number(eventItem.lng))) return;

  closeEventCalendar();
  if (eventMapMarker) eventMapMarker.remove();

  const markerElement = document.createElement("div");
  markerElement.className = "event-map-marker";
  markerElement.innerHTML = '<i class="fa-solid fa-calendar-day"></i>';

  eventMapMarker = new maplibregl.Marker({ element: markerElement, anchor: "bottom" })
    .setLngLat([Number(eventItem.lng), Number(eventItem.lat)])
    .setPopup(new maplibregl.Popup({ offset: 24 }).setHTML(`
      <div class="p-1 min-w-[190px]">
        <p class="text-[10px] font-bold uppercase tracking-wide text-violet-600">${escapeEventHtml(eventItem.kategori || "Event")}</p>
        <h3 class="mt-1 text-sm font-extrabold text-slate-800">${escapeEventHtml(eventItem.judul)}</h3>
        <p class="mt-1 text-xs text-slate-500"><i class="fa-solid fa-location-dot mr-1"></i>${escapeEventHtml(eventItem.lokasi)}</p>
      </div>`))
    .addTo(map);

  eventMapMarker.togglePopup();
  map.flyTo({
    center: [Number(eventItem.lng), Number(eventItem.lat)],
    zoom: 16,
    pitch: 0,
    bearing: 0,
    duration: 1600,
    essential: true,
  });
}


function updateTrial3DUI() {
  const btnGeoJSON = document.getElementById("btn-trial-geojson-3d");
  const btnGLB = document.getElementById("btn-trial-glb-3d");
  const status = document.getElementById("trial-3d-status");

  const dropdownButton = document.getElementById("btn-nongsa-dropdown");
  const dropdownLabel = document.getElementById("nongsa-dropdown-label");
  const dropdownIcon = document.getElementById("nongsa-dropdown-icon");

  const hasActive3DMode = isTrialGeoJSON3DVisible || isTrialGLB3DVisible;
  const activeMeta = activeNongsa3DCategory
    ? NONGSA_LAYER_DROPDOWN_META[activeNongsa3DCategory]
    : null;

  if (btnGeoJSON) {
    btnGeoJSON.classList.toggle("bg-amber-600", isTrialGeoJSON3DVisible);
    btnGeoJSON.classList.toggle("text-white", isTrialGeoJSON3DVisible);
    btnGeoJSON.classList.toggle("bg-slate-100", !isTrialGeoJSON3DVisible);
    btnGeoJSON.classList.toggle("text-slate-600", !isTrialGeoJSON3DVisible);
    btnGeoJSON.innerHTML = isTrialGeoJSON3DVisible
      ? '<i class="fa-solid fa-vector-square mr-1"></i> GeoJSON ON'
      : '<i class="fa-regular fa-vector-square mr-1"></i> GeoJSON';
  }

  if (btnGLB) {
    btnGLB.classList.toggle("bg-violet-600", isTrialGLB3DVisible);
    btnGLB.classList.toggle("text-white", isTrialGLB3DVisible);
    btnGLB.classList.toggle("bg-slate-100", !isTrialGLB3DVisible);
    btnGLB.classList.toggle("text-slate-600", !isTrialGLB3DVisible);
    btnGLB.innerHTML = isTrialGLB3DVisible
      ? '<i class="fa-solid fa-cube mr-1"></i> GLB ON'
      : '<i class="fa-solid fa-cube mr-1"></i> GLB';
  }

  if (dropdownLabel) {
    dropdownLabel.textContent = activeMeta ? activeMeta.label : "All";
  }

  if (dropdownIcon) {
    dropdownIcon.className = activeMeta
      ? `${activeMeta.icon} ${hasActive3DMode ? "text-white" : activeMeta.iconColor}`
      : "fa-solid fa-layer-group text-sky-600";
  }

  if (dropdownButton) {
    dropdownButton.classList.toggle("bg-sky-600", hasActive3DMode && Boolean(activeMeta));
    dropdownButton.classList.toggle("text-white", hasActive3DMode && Boolean(activeMeta));
    dropdownButton.classList.toggle("border-sky-600", hasActive3DMode && Boolean(activeMeta));
    dropdownButton.classList.toggle("shadow-lg", hasActive3DMode && Boolean(activeMeta));

    dropdownButton.classList.toggle("bg-slate-100", !(hasActive3DMode && activeMeta));
    dropdownButton.classList.toggle("text-slate-700", !(hasActive3DMode && activeMeta));
    dropdownButton.classList.toggle("border-slate-200", !(hasActive3DMode && activeMeta));
  }

  document.querySelectorAll(".btn-nongsa-layer").forEach((button) => {
    const category = button.dataset.nongsaLayer;
    const active = activeNongsa3DCategory === category;

    button.classList.toggle("bg-sky-50", active);
    button.classList.toggle("text-sky-700", active);
    button.classList.toggle("shadow-inner", active);
    button.classList.toggle("text-slate-700", !active);

    Object.values(NONGSA_TRIAL_CATEGORIES).forEach((config) => {
      if (config.activeClass) button.classList.remove(config.activeClass);
    });

    if (active && category !== "all") {
      const activeClass = NONGSA_TRIAL_CATEGORIES[category]?.activeClass;
      if (activeClass) button.classList.add(activeClass);
    }
  });

  if (!status) return;

  const getActiveCategoryLabel = () => {
    if (activeNongsa3DCategory === "all") return "Semua Layer";
    return NONGSA_TRIAL_CATEGORIES[activeNongsa3DCategory]?.label || "belum dipilih";
  };

  const activeLayers = [];
  if (isTrialGeoJSON3DVisible) activeLayers.push(`GeoJSON Nongsa: ${getActiveCategoryLabel()}`);
  if (isTrialGLB3DVisible) activeLayers.push(`GLB Nongsa: ${getActiveCategoryLabel()}`);

  const activeGlbErrors = [];
  if (isTrialGLB3DVisible) {
    getActiveNongsaGLBModels().forEach(({ model }) => {
      if (trialGLBLoadErrors[model.layerId]) activeGlbErrors.push(model);
    });
  }

  if (activeGlbErrors.length > 0) {
    const label = getActiveCategoryLabel();
    status.textContent = `${activeGlbErrors.length} model ${label} gagal dimuat. Cek nama file/path di static/models atau ukuran model.`;
  } else if (activeLayers.length > 0) {
    status.textContent =
      activeNongsa3DCategory === "all"
        ? `Percobaan aktif: ${activeLayers.join(" + ")}. Semua layer kategori tampil.`
        : `Percobaan aktif: ${activeLayers.join(" + ")}. Hanya kategori yang dipilih yang tampil.`;
  } else {
    status.textContent = "Percobaan OFF. Pilih GeoJSON atau GLB, lalu pilih kategori pada dropdown Layer 3D Nongsa.";
  }
}

function focusTrial3DMap(duration = 900, center = TRIAL_3D_CENTER) {
  map.easeTo({
    center,
    zoom: Math.max(map.getZoom(), 16.2),
    pitch: MAP_3D_VIEW.pitch,
    bearing: MAP_3D_VIEW.bearing,
    duration,
    essential: true,
  });
}

async function addTrialGeoJSON3DLayer() {
  if (trialGeoJSON3DLayerReady) return;

  try {
    if (!map.getSource(TRIAL_GEOJSON_SOURCE_ID)) {
      map.addSource(TRIAL_GEOJSON_SOURCE_ID, {
        type: "geojson",
        data: TRIAL_GEOJSON_DATA_URL,
      });
    }

    const firstLabelLayerId = getFirstLabelLayerId();

    Object.entries(NONGSA_TRIAL_CATEGORIES).forEach(([category, config]) => {
      const visibleState = isTrialGeoJSON3DVisible && activeNongsa3DCategory === category ? "visible" : "none";
      const filterByCategory = ["==", ["get", "category"], category];

      if (!map.getLayer(config.layerId)) {
        map.addLayer(
          {
            id: config.layerId,
            type: "fill-extrusion",
            source: TRIAL_GEOJSON_SOURCE_ID,
            minzoom: 12,
            filter: filterByCategory,
            layout: { visibility: visibleState },
            paint: {
              "fill-extrusion-color": ["coalesce", ["get", "color"], config.color],
              "fill-extrusion-height": ["coalesce", ["get", "height"], 30],
              "fill-extrusion-base": ["coalesce", ["get", "base"], 0],
              "fill-extrusion-opacity": 0.92,
              "fill-extrusion-vertical-gradient": true,
            },
          },
          firstLabelLayerId
        );
      }

      if (!map.getLayer(config.outlineId)) {
        map.addLayer(
          {
            id: config.outlineId,
            type: "line",
            source: TRIAL_GEOJSON_SOURCE_ID,
            minzoom: 12,
            filter: filterByCategory,
            layout: { visibility: visibleState },
            paint: {
              "line-color": "#0f172a",
              "line-opacity": 0.6,
              "line-width": 1.1,
            },
          },
          firstLabelLayerId
        );
      }

      if (!map.getLayer(config.labelId)) {
        map.addLayer({
          id: config.labelId,
          type: "symbol",
          source: TRIAL_GEOJSON_SOURCE_ID,
          minzoom: 14,
          filter: filterByCategory,
          layout: {
            visibility: visibleState,
            "text-field": ["get", "name"],
            "text-size": 11,
            "text-font": ["Noto Sans Regular"],
            "text-anchor": "top",
            "text-offset": [0, 1.0],
          },
          paint: {
            "text-color": "#0f172a",
            "text-halo-color": "#ffffff",
            "text-halo-width": 1.5,
          },
        });
      }
    });

    trialGeoJSON3DLayerReady = true;
    updateNongsa3DLayerVisibility();
  } catch (error) {
    console.warn("Layer percobaan GeoJSON 3D Nongsa gagal dimuat:", error);
    const status = document.getElementById("trial-3d-status");
    if (status) status.textContent = "GeoJSON 3D Nongsa gagal dimuat. Cek file static/data/nongsa-demo-3d-destinations.geojson.";
  }
}

function updateNongsa3DLayerVisibility() {
  if (!trialGeoJSON3DLayerReady) return;

  Object.entries(NONGSA_TRIAL_CATEGORIES).forEach(([category, config]) => {
    const visible =
      isTrialGeoJSON3DVisible &&
      (activeNongsa3DCategory === "all" || activeNongsa3DCategory === category);
    const visibility = visible ? "visible" : "none";

    [config.layerId, config.outlineId, config.labelId].forEach((layerId) => {
      if (map.getLayer(layerId)) {
        map.setLayoutProperty(layerId, "visibility", visibility);
      }
    });
  });
}

function setTrialGeoJSON3DVisibility(visible, category = activeNongsa3DCategory) {
  isTrialGeoJSON3DVisible = visible;

  if (visible) {
    // Mode GeoJSON dan GLB dibuat saling eksklusif agar tidak menumpuk.
    isTrialGLB3DVisible = false;
    activeNongsa3DCategory = category || "all";
  } else if (!isTrialGLB3DVisible) {
    activeNongsa3DCategory = null;
  }

  if (!trialGeoJSON3DLayerReady) {
    addTrialGeoJSON3DLayer().then(() => {
      updateNongsa3DLayerVisibility();
      if (isTrialGeoJSON3DVisible) {
        const target = NONGSA_TRIAL_CATEGORIES[activeNongsa3DCategory]?.center || TRIAL_3D_CENTER;
        focusTrial3DMap(900, target);
      }
      updateTrial3DNameMarkers();
      updateTrial3DUI();
      map.triggerRepaint();
    });
    updateTrial3DUI();
    return;
  }

  updateNongsa3DLayerVisibility();

  if (visible) {
    const target = NONGSA_TRIAL_CATEGORIES[activeNongsa3DCategory]?.center || TRIAL_3D_CENTER;
    focusTrial3DMap(900, target);
  }
  updateTrial3DNameMarkers();
  updateTrial3DUI();
  map.triggerRepaint();
}

function setNongsaTrialLayer(category) {
  if (category !== "all" && !NONGSA_TRIAL_CATEGORIES[category]) return;

  // Klik kategori yang sama dua kali: layer aktif turun/hilang sementara.
  if ((isTrialGeoJSON3DVisible || isTrialGLB3DVisible) && activeNongsa3DCategory === category) {
    if (isTrialGLB3DVisible) {
      setTrialGLB3DVisibility(false);
    } else {
      setTrialGeoJSON3DVisibility(false);
    }
    return;
  }

  // Jika mode GLB sedang aktif, pindahkan kategori GLB.
  // Jika mode GeoJSON sedang aktif atau belum ada mode aktif, gunakan GeoJSON sebagai default awal.
  if (isTrialGLB3DVisible) {
    setTrialGLB3DVisibility(true, category);
  } else {
    setTrialGeoJSON3DVisibility(true, category);
  }
}

function toggleTrialGeoJSON3D() {
  if (isTrialGeoJSON3DVisible) {
    setTrialGeoJSON3DVisibility(false);
  } else {
    setTrialGeoJSON3DVisibility(true, activeNongsa3DCategory || "all");
  }
}

function getNongsaGLBModels(category, config = NONGSA_TRIAL_CATEGORIES[category]) {
  if (!config) return [];

  const rawModels = Array.isArray(config.glbModels) && config.glbModels.length > 0
    ? config.glbModels
    : [
        {
          label: config.label,
          layerId: config.glbLayerId,
          url: config.glbUrl,
          origin: config.glbOrigin || config.center,
          altitude: config.glbAltitude || 0,
          scale: config.glbScale || 80,
          rotation: config.glbRotation || [Math.PI / 2, 0, 0],
        },
      ];

  return rawModels.map((model, index) => ({
    label: model.label || `${config.label} ${index + 1}`,
    layerId: model.layerId || `trial-nongsa-glb-${category}-${index + 1}-layer`,
    url: model.url || model.glbUrl || config.glbUrl,
    origin: model.origin || model.glbOrigin || config.glbOrigin || config.center || TRIAL_3D_CENTER,
    altitude: model.altitude ?? model.glbAltitude ?? config.glbAltitude ?? 0,
    scale: model.scale ?? model.glbScale ?? config.glbScale ?? 80,
    rotation: model.rotation || model.glbRotation || config.glbRotation || [Math.PI / 2, 0, 0],
  }));
}

function getNongsaGLBCategoryFocus(category) {
  if (category === "all") return TRIAL_3D_CENTER;

  const config = NONGSA_TRIAL_CATEGORIES[category];
  const models = getNongsaGLBModels(category, config);

  return config?.center || models[0]?.origin || TRIAL_3D_CENTER;
}


function getActiveNongsaGLBModels() {
  const categories = activeNongsa3DCategory === "all"
    ? Object.keys(NONGSA_TRIAL_CATEGORIES)
    : [activeNongsa3DCategory];

  return categories.flatMap((category) => {
    const config = NONGSA_TRIAL_CATEGORIES[category];
    if (!config) return [];
    return getNongsaGLBModels(category, config).map((model) => ({ category, config, model }));
  });
}

function clearTrial3DNameMarkers() {
  trial3DNameMarkers.forEach((marker) => marker.remove());
  trial3DNameMarkers = [];
}

function createTrial3DNameMarkerElement(modelConfig, config) {
  const element = document.createElement("div");
  element.className = "trial-3d-name-marker";
  element.style.setProperty("--accent", config.color || "#0284c7");
  element.innerHTML = `
    <div class="trial-3d-name-card">
      <span class="trial-3d-name-dot"></span>
      <span>${escapeEventHtml(modelConfig.label || config.label || "Bangunan 3D")}</span>
    </div>
  `;
  return element;
}

function updateTrial3DNameMarkers() {
  clearTrial3DNameMarkers();

  if (!SHOW_TRIAL_3D_NAME_POPUPS) return;
  if (!isTrialGLB3DVisible) return;

  getActiveNongsaGLBModels().forEach(({ config, model }) => {
    const element = createTrial3DNameMarkerElement(model, config);
    const marker = new maplibregl.Marker({ element, anchor: "bottom" })
      .setLngLat(model.origin)
      .addTo(map);
    trial3DNameMarkers.push(marker);
  });
}

function createNongsaGLBLayer(category, config, modelConfig, modelIndex = 0) {
  const modelCoordinate = maplibregl.MercatorCoordinate.fromLngLat(
    modelConfig.origin || config.glbOrigin || config.center || TRIAL_3D_CENTER,
    modelConfig.altitude || 0
  );

  const rotation = modelConfig.rotation || config.glbRotation || [Math.PI / 2, 0, 0];
  const modelTransform = {
    translateX: modelCoordinate.x,
    translateY: modelCoordinate.y,
    translateZ: modelCoordinate.z,
    rotateX: rotation[0],
    rotateY: rotation[1],
    rotateZ: rotation[2],
    scale: modelCoordinate.meterInMercatorCoordinateUnits() * (modelConfig.scale || config.glbScale || 80),
  };

  return {
    id: modelConfig.layerId,
    type: "custom",
    renderingMode: "3d",

    onAdd: function (mapInstance, gl) {
      this.map = mapInstance;
      this.camera = new THREE.Camera();
      this.scene = new THREE.Scene();

      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
      directionalLight.position.set(0, -70, 100).normalize();
      this.scene.add(directionalLight);

      const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.45);
      directionalLight2.position.set(70, 70, 100).normalize();
      this.scene.add(directionalLight2);

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
      this.scene.add(ambientLight);

      const applyLoadedModel = (sourceScene) => {
        trialGLBModelLoaded[modelConfig.layerId] = true;
        delete trialGLBLoadErrors[modelConfig.layerId];

        // Clone dipakai supaya satu file GLB yang sama bisa muncul di beberapa titik
        // tanpa harus mengunduh file yang sama berkali-kali.
        const model = sourceScene.clone(true);

        // Normalisasi model agar model GLB percobaan/model eksternal tidak hilang
        // karena terlalu kecil, terlalu besar, atau origin-nya jauh dari pusat model.
        if (TRIAL_GLB_NORMALIZE_MODEL) {
          const box = new THREE.Box3().setFromObject(model);
          const size = box.getSize(new THREE.Vector3());
          const center = box.getCenter(new THREE.Vector3());
          const maxAxis = Math.max(size.x, size.y, size.z);

          model.position.sub(center);
          if (maxAxis > 0) {
            model.scale.setScalar(1 / maxAxis);
          }
        }

        model.traverse((child) => {
          if (child.isMesh && child.material) {
            child.material.side = THREE.DoubleSide;
            child.material.needsUpdate = true;
          }
        });

        this.scene.add(model);
        this.map.triggerRepaint();
        updateTrial3DUI();
        console.info(`Model ${modelConfig.label} berhasil dimuat:`, modelConfig.url);
      };

      const handleLoadError = (error) => {
        trialGLBLoadErrors[modelConfig.layerId] = error;
        console.warn(`Model  ${modelConfig.label} gagal dimuat:`, error);
        updateTrial3DUI();
      };

      if (trialGLBModelSceneCache[modelConfig.url]) {
        applyLoadedModel(trialGLBModelSceneCache[modelConfig.url]);
      } else {
        if (!trialGLBModelPending[modelConfig.url]) {
          trialGLBModelPending[modelConfig.url] = [];
        }

        trialGLBModelPending[modelConfig.url].push({ onSuccess: applyLoadedModel, onError: handleLoadError });

        if (trialGLBModelPending[modelConfig.url].length === 1) {
          const loader = new THREE.GLTFLoader();
          loader.load(
            modelConfig.url,
            (gltf) => {
              trialGLBModelSceneCache[modelConfig.url] = gltf.scene;
              const callbacks = trialGLBModelPending[modelConfig.url] || [];
              delete trialGLBModelPending[modelConfig.url];
              callbacks.forEach((callback) => callback.onSuccess(gltf.scene));
            },
            undefined,
            (error) => {
              const callbacks = trialGLBModelPending[modelConfig.url] || [];
              delete trialGLBModelPending[modelConfig.url];
              callbacks.forEach((callback) => callback.onError(error));
            }
          );
        }
      }

      this.renderer = new THREE.WebGLRenderer({
        canvas: mapInstance.getCanvas(),
        context: gl,
        antialias: true,
      });
      this.renderer.autoClear = false;
    },

    render: function (gl, args) {
      const visible =
        isTrialGLB3DVisible &&
        (activeNongsa3DCategory === "all" || activeNongsa3DCategory === category);

      if (!visible) return;

      // MapLibre GL JS v5 mengirim object args, bukan matrix array langsung.
      // Fallback Array.isArray dibuat agar tetap aman bila versi MapLibre berbeda.
      const projectionMatrix = Array.isArray(args)
        ? args
        : args?.defaultProjectionData?.mainMatrix;

      if (!projectionMatrix) {
        return;
      }

      const rotationX = new THREE.Matrix4().makeRotationAxis(
        new THREE.Vector3(1, 0, 0),
        modelTransform.rotateX
      );
      const rotationY = new THREE.Matrix4().makeRotationAxis(
        new THREE.Vector3(0, 1, 0),
        modelTransform.rotateY
      );
      const rotationZ = new THREE.Matrix4().makeRotationAxis(
        new THREE.Vector3(0, 0, 1),
        modelTransform.rotateZ
      );

      const mapMatrix = new THREE.Matrix4().fromArray(projectionMatrix);
      const modelMatrix = new THREE.Matrix4()
        .makeTranslation(modelTransform.translateX, modelTransform.translateY, modelTransform.translateZ)
        .scale(new THREE.Vector3(modelTransform.scale, -modelTransform.scale, modelTransform.scale))
        .multiply(rotationX)
        .multiply(rotationY)
        .multiply(rotationZ);

      this.camera.projectionMatrix = mapMatrix.multiply(modelMatrix);
      this.renderer.resetState();
      this.renderer.render(this.scene, this.camera);
      this.map.triggerRepaint();
    },
  };
}

function addTrialGLBModelLayers(category = null) {
  const entries =
    category && category !== "all"
      ? [[category, NONGSA_TRIAL_CATEGORIES[category]]]
      : Object.entries(NONGSA_TRIAL_CATEGORIES);

  if (!window.THREE || !THREE.GLTFLoader) {
    entries.forEach(([categoryKey, config]) => {
      getNongsaGLBModels(categoryKey, config).forEach((modelConfig) => {
        trialGLBLoadErrors[modelConfig.layerId] = new Error("Three.js atau GLTFLoader belum dimuat.");
      });
    });
    updateTrial3DUI();
    console.warn("Three.js atau GLTFLoader belum tersedia untuk layer GLB.");
    return;
  }

  try {
    entries.forEach(([categoryKey, config]) => {
      if (!config) return;

      const models = getNongsaGLBModels(categoryKey, config);
      models.forEach((modelConfig, index) => {
        if (!map.getLayer(modelConfig.layerId)) {
          map.addLayer(createNongsaGLBLayer(categoryKey, config, modelConfig, index));
        }
      });
      trialGLBCategoryLayerReady[categoryKey] = true;
    });

    trialGLB3DLayerReady = Object.keys(NONGSA_TRIAL_CATEGORIES).every(
      (categoryKey) => trialGLBCategoryLayerReady[categoryKey]
    );
  } catch (error) {
    console.warn("Layer percobaan GLB kategori Nongsa gagal ditambahkan:", error);
  }
}

function setTrialGLB3DVisibility(visible, category = activeNongsa3DCategory) {
  isTrialGLB3DVisible = visible;

  if (visible) {
    // Mode GLB dan GeoJSON dibuat saling eksklusif agar tidak menumpuk.
    isTrialGeoJSON3DVisible = false;
    activeNongsa3DCategory = category || "all";
    updateNongsa3DLayerVisibility();

    const needLoadGLB =
      activeNongsa3DCategory === "all"
        ? Object.keys(NONGSA_TRIAL_CATEGORIES).some((key) => !trialGLBCategoryLayerReady[key])
        : !trialGLBCategoryLayerReady[activeNongsa3DCategory];

    if (needLoadGLB) {
      addTrialGLBModelLayers(activeNongsa3DCategory);
    }

    const target = getNongsaGLBCategoryFocus(activeNongsa3DCategory);
    focusTrial3DMap(900, target);
  } else if (!isTrialGeoJSON3DVisible) {
    activeNongsa3DCategory = null;
  }

  updateTrial3DNameMarkers();
  updateTrial3DUI();
  map.triggerRepaint();
}

function toggleTrialGLB3D() {
  if (isTrialGLB3DVisible) {
    setTrialGLB3DVisibility(false);
  } else {
    setTrialGLB3DVisibility(true, activeNongsa3DCategory || "all");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const btnOpenEvents = document.getElementById("btn-open-events");
  const btnCloseEvents = document.getElementById("btn-close-events");
  const eventBackdrop = document.getElementById("event-modal-backdrop");
  const btnEventPrev = document.getElementById("btn-event-prev");
  const btnEventNext = document.getElementById("btn-event-next");
  const btnEventToday = document.getElementById("btn-event-today");
  const eventList = document.getElementById("event-list");

  if (btnOpenEvents) btnOpenEvents.addEventListener("click", openEventCalendar);
  if (btnCloseEvents) btnCloseEvents.addEventListener("click", closeEventCalendar);
  if (eventBackdrop) eventBackdrop.addEventListener("click", closeEventCalendar);
  if (btnEventPrev) btnEventPrev.addEventListener("click", () => {
    eventCalendarCursor = new Date(eventCalendarCursor.getFullYear(), eventCalendarCursor.getMonth() - 1, 1);
    renderEventCalendarGrid();
  });
  if (btnEventNext) btnEventNext.addEventListener("click", () => {
    eventCalendarCursor = new Date(eventCalendarCursor.getFullYear(), eventCalendarCursor.getMonth() + 1, 1);
    renderEventCalendarGrid();
  });
  if (btnEventToday) btnEventToday.addEventListener("click", () => selectEventCalendarDate(eventDateToIso(new Date())));
  if (eventList) eventList.addEventListener("click", (event) => {
    const mapButton = event.target.closest(".btn-event-map");
    if (mapButton) focusEventOnMap(mapButton.dataset.eventId);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeEventCalendar();
  });
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const closeSidebarBtn = document.getElementById("close-sidebar");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("mobile-overlay");
  const btnTrialGeoJSON3D = document.getElementById("btn-trial-geojson-3d");
  const btnTrialGLB3D = document.getElementById("btn-trial-glb-3d");


  const nongsaDropdownWrapper = document.getElementById("nongsa-dropdown-wrapper");
  const nongsaDropdownButton = document.getElementById("btn-nongsa-dropdown");
  const nongsaDropdownMenu = document.getElementById("nongsa-dropdown-menu");
  const nongsaDropdownChevron = document.getElementById("nongsa-dropdown-chevron");

  const setNongsaDropdownOpen = (open) => {
    if (!nongsaDropdownButton || !nongsaDropdownMenu) return;

    nongsaDropdownButton.setAttribute("aria-expanded", open ? "true" : "false");
    nongsaDropdownMenu.classList.toggle("hidden", !open);

    if (nongsaDropdownChevron) {
      nongsaDropdownChevron.classList.toggle("rotate-180", open);
    }
  };

  updateTrial3DUI();

  if (btnTrialGeoJSON3D) {
    btnTrialGeoJSON3D.addEventListener("click", () => {
      toggleTrialGeoJSON3D();
      setNongsaDropdownOpen(false);
    });
  }

  if (btnTrialGLB3D) {
    btnTrialGLB3D.addEventListener("click", () => {
      toggleTrialGLB3D();
      setNongsaDropdownOpen(false);
    });
  }

  if (nongsaDropdownButton) {
    nongsaDropdownButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();

      const isOpen = nongsaDropdownButton.getAttribute("aria-expanded") === "true";
      setNongsaDropdownOpen(!isOpen);
    });
  }

  if (nongsaDropdownMenu) {
    nongsaDropdownMenu.addEventListener("click", (event) => {
      event.stopPropagation();
    });
  }

  document.querySelectorAll(".btn-nongsa-layer").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();

      setNongsaTrialLayer(button.dataset.nongsaLayer);
      setNongsaDropdownOpen(false);
    });
  });

  document.addEventListener("click", (event) => {
    if (nongsaDropdownWrapper && !nongsaDropdownWrapper.contains(event.target)) {
      setNongsaDropdownOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setNongsaDropdownOpen(false);
    }
  });

  const openSidebar = () => {
    sidebar.classList.remove("hidden");
    setTimeout(() => {
      sidebar.classList.remove("sidebar-closed");
      sidebar.classList.add("sidebar-open");
      overlay.classList.remove("hidden");
      setTimeout(() => overlay.classList.remove("opacity-0"), 10);
    }, 10);
  };

  const closeSidebar = () => {
    sidebar.classList.remove("sidebar-open");
    sidebar.classList.add("sidebar-closed");
    overlay.classList.add("opacity-0");
    setTimeout(() => {
      overlay.classList.add("hidden");
      if (window.innerWidth < 768) {
        sidebar.classList.add("hidden");
      }
    }, 300);
  };

  mobileMenuBtn.addEventListener("click", openSidebar);
  closeSidebarBtn.addEventListener("click", closeSidebar);
  overlay.addEventListener("click", closeSidebar);

  document.getElementById("filter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    fetchDestinasi();
    if (window.innerWidth < 768) closeSidebar();
  });

  document.getElementById("search-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      fetchDestinasi();
    }
  });

  document.getElementById("reset-filter").addEventListener("click", () => {
    document.getElementById("filter-form").reset();
    document.getElementById("search-input").value = "";
    fetchDestinasi();
  });

  map.on("click", (e) => {
    if (window.selectingMapTarget) {
      const lat = e.lngLat.lat;
      const lng = e.lngLat.lng;
      setInputFromLocation(window.selectingMapTarget, `Custom Location (${lat.toFixed(5)}, ${lng.toFixed(5)})`, lat, lng);

      const marker = new maplibregl.Marker({ title: "Custom Location" })
        .setLngLat([lng, lat])
        .addTo(map);
      customMapMarkers.push(marker);

      resetPickMapButtons();
      window.selectingMapTarget = null;
    }
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-pick-map");
    if (btn) {
      const input = btn.previousElementSibling;
      if (input) {
        window.selectingMapTarget = input;
        resetPickMapButtons();
        btn.textContent = "Memilih...";
        btn.classList.remove("bg-brand-blue");
        btn.classList.add("bg-blue-800");
      }
    }
  });

  const tabMyTrip = document.getElementById("tab-mytrip");
  const tabDestination = document.getElementById("tab-destination");
  const contentMyTrip = document.getElementById("content-mytrip");
  const contentDestination = document.getElementById("content-destination");

  if (tabMyTrip && tabDestination) {
    tabMyTrip.classList.add("tab-active");
    tabDestination.classList.add("tab-inactive");
    tabMyTrip.classList.remove("text-brand-blue", "bg-white", "shadow-sm");

    tabMyTrip.addEventListener("click", () => {
      tabMyTrip.classList.remove("tab-inactive");
      tabMyTrip.classList.add("tab-active");
      tabDestination.classList.remove("tab-active");
      tabDestination.classList.add("tab-inactive");
      contentMyTrip.classList.remove("hidden");
      contentDestination.classList.add("hidden");
    });

    tabDestination.addEventListener("click", () => {
      tabDestination.classList.remove("tab-inactive");
      tabDestination.classList.add("tab-active");
      tabMyTrip.classList.remove("tab-active");
      tabMyTrip.classList.add("tab-inactive");
      contentDestination.classList.remove("hidden");
      contentMyTrip.classList.add("hidden");
    });
  }

  const btnAddDest = document.getElementById("btn-add-dest");
  const dynamicDestContainer = document.getElementById("dynamic-destinations");

  if (btnAddDest && dynamicDestContainer) {
    btnAddDest.addEventListener("click", () => {
      const destCount = dynamicDestContainer.querySelectorAll(".destination-group").length + 1;
      const groupDiv = document.createElement("div");
      groupDiv.className = "destination-group animate-[fadeIn_0.3s_ease-out]";
      groupDiv.innerHTML = `
        <div class="flex justify-between items-end mb-1.5 mt-4">
          <label class="block text-xs font-bold text-slate-700">Destinasi ${destCount}</label>
          <button type="button" class="btn-remove-dest text-[10px] text-rose-500 hover:text-rose-700 font-bold"><i class="fa-solid fa-trash-can"></i> Hapus</button>
        </div>
        <div class="flex gap-2">
          <input type="text" list="dest-list" placeholder="Cari atau pilih di peta"
            class="route-input route-dest-input w-full px-3 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-blue" autocomplete="off">
          <button type="button" class="btn-pick-map bg-brand-blue text-white px-3 py-2.5 rounded-xl text-xs font-bold hover:bg-blue-700 transition shadow-sm whitespace-nowrap">📍</button>
        </div>
      `;

      const removeBtn = groupDiv.querySelector(".btn-remove-dest");
      removeBtn.addEventListener("click", () => {
        groupDiv.remove();
        updateDestinationLabels();
      });

      dynamicDestContainer.appendChild(groupDiv);
    });
  }

  function updateDestinationLabels() {
    if (!dynamicDestContainer) return;
    const groups = dynamicDestContainer.querySelectorAll(".destination-group");
    groups.forEach((group, index) => {
      const label = group.querySelector("label");
      if (label) label.textContent = `Destinasi ${index + 1}`;
    });
  }

  const btnGenerateRoute = document.getElementById("btn-generate-route");
  if (btnGenerateRoute) {
    btnGenerateRoute.addEventListener("click", generateRoute);
  }

  const btnClearRoute = document.getElementById("btn-clear-route");
  if (btnClearRoute) {
    btnClearRoute.addEventListener("click", () => {
      removeRouteLayer();
      clearRouteMarkers();
      clearCustomMapMarkers();

      const summaryContainer = document.getElementById("route-summary");
      if (summaryContainer) summaryContainer.classList.add("hidden");

      document.querySelectorAll(".route-input").forEach((input) => {
        input.value = "";
        delete input.dataset.lat;
        delete input.dataset.lng;
      });

      if (dynamicDestContainer) {
        const groups = dynamicDestContainer.querySelectorAll(".destination-group");
        for (let i = 1; i < groups.length; i++) {
          groups[i].remove();
        }
        updateDestinationLabels();
      }

      resetMapTo2D();
    });
  }

  document.getElementById("btn-lokasi").addEventListener("click", () => {
    if (!navigator.geolocation) {
      alert("Browser Anda tidak mendukung fitur lokasi GPS.");
      return;
    }

    const icon = document.querySelector("#btn-lokasi i");
    icon.classList.add("fa-spin");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        if (userMarker) userMarker.remove();

        userMarker = new maplibregl.Marker({
          element: createUserMarkerElement(),
          anchor: "center",
        })
          .setLngLat([lng, lat])
          .setPopup(new maplibregl.Popup({ offset: 18 }).setHTML('<div class="text-center p-1"><b class="text-sm text-brand-blue">Anda berada di sini</b></div>'))
          .addTo(map);

        userMarker.togglePopup();

        map.flyTo({
          center: [lng, lat],
          zoom: 13,
          pitch: 0,
          bearing: 0,
          duration: 1000,
          essential: true,
        });

        icon.classList.remove("fa-spin");
      },
      (error) => {
        console.error(error);
        alert("Gagal mendapatkan lokasi. Pastikan Anda mengizinkan akses GPS di browser.");
        icon.classList.remove("fa-spin");
      },
      { enableHighAccuracy: true }
    );
  });

  window.updateRouteDestinations = function (destinations) {
    const dataList = document.getElementById("dest-list");
    if (dataList && destinations) {
      dataList.innerHTML = "";
      destinations.forEach((dest) => {
        const opt = document.createElement("option");
        opt.value = dest.nama;
        dataList.appendChild(opt);
      });
    }
  };

  window.selectingMapTarget = null;

  const loadInitialDestinations = () => {
    setTimeout(() => {
      fetchDestinasi();
    }, 300);
  };

  if (map.loaded()) {
    loadInitialDestinations();
  } else {
    map.once("load", loadInitialDestinations);
  }

  loadItinerary();
});

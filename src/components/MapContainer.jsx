import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const moroccoBounds = L.latLngBounds(
  [27.5, -13],
  [35.5, -1]
)

function MapBounds() {
  const map = useMap()
  useEffect(() => {
    map.setMaxBounds(moroccoBounds)
    map.setMinZoom(5)
    map.setMaxZoom(10)
  }, [map])
  return null
}

function CountryLayer() {
  const map = useMap()
  const loaded = useRef(false)
  
  useEffect(() => {
    if (loaded.current) return
    loaded.current = true
    
    fetch('https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson')
      .then(res => res.json())
      .then(data => {
        const geoJsonLayer = L.geoJSON(data, {
          style: (feature) => {
            const name = feature.properties.ADMIN || feature.properties.name
            if (name === 'Morocco') {
              return {
                fillColor: '#FDF8F0',
                fillOpacity: 0.3,
                color: '#C19A6B',
                weight: 2.5,
                lineCap: 'round',
                lineJoin: 'round'
              }
            }
            return {
              fillColor: '#F4EBD0',
              fillOpacity: 1,
              color: 'transparent',
              weight: 0
            }
          }
        }).addTo(map)
        
        return () => {
          map.removeLayer(geoJsonLayer)
        }
      })
      .catch(err => console.error('Error loading GeoJSON:', err))
  }, [map])
  
  return null
}

const moroccoCities = [
  { name: 'Casablanca', coords: [33.5731, -7.5898], type: 'city' },
  { name: 'Rabat', coords: [34.0209, -6.8416], type: 'city' },
  { name: 'Marrakech', coords: [31.6295, -7.9811], type: 'city' },
  { name: 'Fes', coords: [34.0331, -5.0003], type: 'city' },
  { name: 'Tangier', coords: [35.7595, -5.8340], type: 'city' },
  { name: 'Agadir', coords: [30.4278, -9.5981], type: 'city' },
  { name: 'Meknes', coords: [33.8935, -5.5473], type: 'city' },
  { name: 'Oujda', coords: [34.6814, -1.9076], type: 'city' },
  { name: 'Essaouira', coords: [31.5085, -9.7595], type: 'city' },
  { name: 'Chefchaouen', coords: [35.1714, -5.2697], type: 'city' },
  { name: 'Ouarzazate', coords: [30.9333, -6.9167], type: 'city' },
  { name: 'Merzouga', coords: [31.0803, -4.0134], type: 'village' },
  { name: 'Safi', coords: [32.2939, -9.2372], type: 'city' },
  { name: 'El Jadida', coords: [33.2316, -8.5007], type: 'city' },
  { name: 'Tetouan', coords: [35.5785, -5.3684], type: 'city' },
  { name: 'Ifrane', coords: [33.5286, -5.1076], type: 'village' },
  { name: 'Azrou', coords: [33.4314, -5.2193], type: 'village' },
  { name: 'Midelt', coords: [32.6852, -4.7378], type: 'village' },
  { name: 'Errachidia', coords: [31.9304, -4.4255], type: 'city' },
  { name: 'Zagora', coords: [30.3327, -5.8386], type: 'village' },
  { name: 'Tiznit', coords: [29.6968, -9.7315], type: 'village' },
  { name: 'Asilah', coords: [35.4653, -6.0348], type: 'village' },
  { name: 'Larache', coords: [35.1932, -6.1547], type: 'city' },
  { name: 'Ksar el-Kebir', coords: [35.0036, -5.9079], type: 'village' },
  { name: 'Taza', coords: [34.2124, -4.0065], type: 'city' },
  { name: 'Nador', coords: [35.1680, -2.9285], type: 'city' },
  { name: 'Al Hoceima', coords: [35.2518, -3.9377], type: 'city' },
  { name: 'Dakhla', coords: [23.6847, -15.9578], type: 'city' },
  { name: 'Laayoune', coords: [27.1253, -13.1625], type: 'city' },
  { name: 'Tarfaya', coords: [27.9373, -12.9326], type: 'village' },
  { name: 'Guelmim', coords: [28.9870, -10.0574], type: 'city' },
  { name: 'Sidi Ifni', coords: [29.3607, -10.1728], type: 'village' },
  { name: 'Tafraout', coords: [29.7104, -8.9807], type: 'village' },
  { name: 'Aremd', coords: [31.0639, -7.9183], type: 'village' },
  { name: 'Imlil', coords: [31.1292, -7.9281], type: 'village' },
  { name: 'Ourika', coords: [31.2619, -7.6856], type: 'village' },
  { name: 'Setti Fatma', coords: [31.2439, -7.6853], type: 'village' },
  { name: 'Tiztoutine', coords: [35.1429, -2.8830], type: 'village' },
  { name: 'Akchour', coords: [35.1253, -5.3264], type: 'village' },
  { name: 'Talassemtane', coords: [35.1156, -5.0508], type: 'region' },
  { name: 'Dadès', coords: [31.6737, -5.9200], type: 'region' },
  { name: 'Todra', coords: [31.5067, -5.6281], type: 'region' },
  { name: 'Souss', coords: [30.4225, -9.5925], type: 'region' },
  { name: 'Massa', coords: [29.8283, -9.8167], type: 'region' },
  { name: 'Haut Atlas', coords: [31.5, -6.5], type: 'region' },
  { name: 'Moyen Atlas', coords: [33.0, -5.0], type: 'region' },
  { name: 'Anti Atlas', coords: [29.5, -8.5], type: 'region' },
  { name: 'Rif', coords: [35.2, -4.5], type: 'region' },
]

const cityIcons = {
  Casablanca: '/assets/thumbnails/Ait_Ben_Haddou.png',
  Rabat: '/assets/thumbnails/Chefchaouen_Architecture.png',
  Marrakech: '/assets/thumbnails/Marrakech_Storytelling.png',
  Fes: '/assets/thumbnails/Fez_Tanneries.png',
  Tangier: '/assets/thumbnails/Safi_Pottery.png',
  Agadir: '/assets/thumbnails/Taliouine_Saffron.png',
  Meknes: '/assets/thumbnails/Marrakech_Storytelling.png',
  Essaouira: '/assets/thumbnails/Gnaoua_Music.png',
  Chefchaouen: '/assets/thumbnails/Chefchaouen_Architecture.png',
  Ouarzazate: '/assets/thumbnails/Ait_Ben_Haddou.png',
  Safi: '/assets/thumbnails/Safi_Pottery.png',
  Tiznit: '/assets/thumbnails/Safi_Pottery.png',
  default: '/assets/thumbnails/Chefchaouen_Architecture.png'
}

function MoroccoLabels() {
  const map = useMap()
  
  useEffect(() => {
    moroccoCities.forEach((city) => {
      const icon = L.divIcon({
        className: `morocco-label label-${city.type}`,
        html: `<span>${city.name}</span>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0]
      })
      L.marker(city.coords, { icon, interactive: false }).addTo(map)
    })
  }, [map])
  
  return null
}

function ChangeView({ center, zoom }) {
  const map = useMap()
  useEffect(() => {
    map.setView(center, zoom)
  }, [center, zoom, map])
  return null
}

function ZoomToLocation({ coordinates }) {
  const map = useMap()
  useEffect(() => {
    if (coordinates) {
      map.flyTo(coordinates, 9, { duration: 0.8 })
    }
  }, [coordinates, map])
  return null
}

function MapEvents({ onMapClick }) {
  const map = useMap()
  useEffect(() => {
    const clickHandler = (e) => {
      if (e.originalEvent.target.classList.contains('leaflet-tile') || 
          e.originalEvent.target.classList.contains('leaflet-layer')) {
        onMapClick()
      }
    }
    map.on('click', clickHandler)
    return () => map.off('click', clickHandler)
  }, [map, onMapClick])
  return null
}

function createCustomIcon(thumbnail, category) {
  const categoryColors = {
    Music: '#9B2335',
    Craftsmanship: '#2D5A27',
    Gastronomy: '#E2725B',
    Architecture: '#1E3A5F'
  }
  
  const color = categoryColors[category] || '#D4A853'
  
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div class="marker-container">
        <img src="${thumbnail}" />
      </div>
    `,
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -24]
  })
}

export default function MapContainerComponent({ data, onMarkerClick, onMapClick, activeSpot }) {
  const center = [31.7917, -7.0926]
  const zoom = 6

  return (
    <MapContainer 
      center={center} 
      zoom={zoom} 
      className="w-full h-full"
      zoomControl={true}
      minZoom={5}
      maxZoom={10}
      maxBounds={moroccoBounds}
      maxBoundsViscosity={1.0}
      preferCanvas={true}
    >
      <ChangeView center={center} zoom={zoom} />
      <MapBounds />
      <ZoomToLocation coordinates={activeSpot?.coordinates} />
      <MapEvents onMapClick={onMapClick} />
      <CountryLayer />
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png"
        keepBuffer={5}
        updateInterval={30}
        noWrap={true}
        className="tile-loading"
      />
      <MoroccoLabels />
      {data.map((item) => {
        const cityItems = data.filter(d => d.city === item.city)
        const cityIndex = cityItems.findIndex(d => d.id === item.id)
        const offsetLng = (cityIndex - (cityItems.length - 1) / 2) * 0.15
        const position = [item.coordinates[0], item.coordinates[1] + offsetLng]
        
        return (
          <Marker
            key={item.id}
            position={position}
            icon={createCustomIcon(item.thumbnail, item.category)}
            eventHandlers={{
              click: () => onMarkerClick(item)
            }}
          />
        )
      })}
    </MapContainer>
  )
}

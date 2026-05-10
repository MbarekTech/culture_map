import { motion } from 'framer-motion'

const categories = [
  { id: 'all', label: 'Tout', icon: null },
  { id: 'Music', label: 'Musique', icon: '/assets/thumbnails/Gnaoua_Music.png' },
  { id: 'Craftsmanship', label: 'Artisanat', icon: '/assets/thumbnails/Safi_Pottery.png' },
  { id: 'Gastronomy', label: 'Gastronomie', icon: '/assets/thumbnails/Taliouine_Saffron.png' },
  { id: 'Architecture', label: 'Architecture', icon: '/assets/thumbnails/Ait_Ben_Haddou.png' },
  { id: 'Heritage', label: 'Patrimoine', icon: '/assets/thumbnails/Marrakech_Storytelling.png' },
  { id: 'Nature', label: 'Nature', icon: '/assets/thumbnails/Fez_Tanneries.png' }
]

const categoryColors = {
  Music: 'bg-moroccan-crimson',
  Craftsmanship: 'bg-moroccan-emerald',
  Gastronomy: 'bg-moroccan-terracotta',
  Architecture: 'bg-moroccan-indigo'
}

export default function CategoryFilter({ activeCategory, onCategoryChange }) {
  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[500]">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex gap-2 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-xl"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category.id
          
          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200
                ${isActive 
                  ? 'bg-moroccan-indigo text-white shadow-md' 
                  : 'text-gray-600 hover:bg-gray-100'
                }
              `}
            >
              {category.icon ? (
                <img 
                  src={category.icon} 
                  alt={category.label} 
                  className="w-5 h-5 object-cover rounded"
                />
              ) : (
                <span className="w-5 h-5 flex items-center justify-center text-xs">★</span>
              )}
              <span className="text-sm font-medium hidden sm:inline">{category.label}</span>
            </button>
          )
        })}
      </motion.div>
    </div>
  )
}

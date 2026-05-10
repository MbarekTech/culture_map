import { motion, AnimatePresence } from 'framer-motion'
import { X, MapPin, Music, Palette, Utensils, Building2, Compass } from 'lucide-react'
import ImageSlider from './ImageSlider'
import AudioPlayer from './AudioPlayer'

const categoryIcons = {
  Music: Music,
  Craftsmanship: Palette,
  Gastronomy: Utensils,
  Architecture: Building2
}

const categoryColors = {
  Music: 'bg-moroccan-crimson',
  Craftsmanship: 'bg-moroccan-emerald',
  Gastronomy: 'bg-moroccan-terracotta',
  Architecture: 'bg-moroccan-indigo'
}

export default function Sidebar({ data, onClose }) {
  if (!data) return null

  const CategoryIcon = categoryIcons[data.category] || MapPin
  const categoryColor = categoryColors[data.category] || 'bg-moroccan-gold'

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed right-0 top-0 h-full w-full md:w-[600px] bg-gradient-to-b from-[#FDF8F0] to-[#F4EBD0] shadow-2xl z-[1000] overflow-hidden flex flex-col"
      >
        <div className="relative">
          <ImageSlider images={data.slideshow} />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 transition-all"
          >
            <X className="w-5 h-5 text-gray-700" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
        </div>

        <div className="flex-1 overflow-y-auto p-6 pb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className={`px-4 py-1.5 rounded-full text-white text-xs font-semibold tracking-wide ${categoryColor}`}>
                {data.category}
              </span>
            </div>
            <span className="flex items-center gap-1.5 text-sm font-medium text-gray-500">
              <MapPin className="w-4 h-4" />
              {data.city}
            </span>
          </div>

          <h2 className="font-display text-2xl font-bold text-moroccan-indigo mb-3 leading-tight">
            {data.title}
          </h2>

          <div className="w-16 h-1 bg-gradient-to-r from-moroccan-terracotta to-moroccan-gold rounded-full mb-5" />

          <p className="font-body text-gray-600 leading-relaxed text-[15px] mb-6">
            {data.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {data.tags?.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1.5 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-full text-xs font-medium text-gray-500 hover:bg-white hover:border-gray-300 transition-colors cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-lg shadow-gray-200/50 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-moroccan-terracotta to-[#c45a42] rounded-xl flex items-center justify-center">
                <CategoryIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-display text-base font-semibold text-gray-800 block">
                  Son de la Culture
                </span>
                <span className="text-xs text-gray-400">Cliquez pour écouter</span>
              </div>
            </div>
            {data.narration_fr ? (
              <AudioPlayer audioUrl={data.narration_fr} title={data.title} autoPlay={true} />
            ) : (
              <AudioPlayer audioUrl={data.audio} title={data.title} autoPlay={true} />
            )}
            {data.ambient_audio && (
              <div className="mt-3">
                <AudioPlayer audioUrl={data.ambient_audio} title={`Ambiance : ${data.title}`} volume={0.08} autoPlay={true} />
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200/50 flex items-center justify-center gap-2 text-gray-400">
            <Compass className="w-4 h-4" />
            <span className="text-xs">Patrimoine Culturel du Maroc</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

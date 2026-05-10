import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import MapContainer from './components/MapContainer'
import Sidebar from './components/Sidebar'
import CategoryFilter from './components/CategoryFilter'
import cultureData from './data/cultureData.json'
import { Compass } from 'lucide-react'

export default function App() {
  const [activeSpot, setActiveSpot] = useState(null)
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredData = useMemo(() => {
    if (activeCategory === 'all') return cultureData
    return cultureData.filter(item => item.category === activeCategory)
  }, [activeCategory])

  const handleMarkerClick = (item) => {
    setActiveSpot(item)
  }

  const handleCloseSidebar = () => {
    setActiveSpot(null)
  }

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
  }

  return (
    <div className="w-screen h-screen relative overflow-hidden">
      <div className="absolute top-0 left-0 z-[400] p-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/95 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-xl"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-moroccan-terracotta rounded-xl flex items-center justify-center">
              <Compass className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold text-moroccan-indigo">
                Maroc
              </h1>
              <p className="font-body text-sm text-gray-500">
                Carte du Patrimoine Culturel
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <CategoryFilter 
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />

      <div className="w-full h-full">
        <MapContainer 
          data={filteredData}
          onMarkerClick={handleMarkerClick}
          onMapClick={handleCloseSidebar}
          activeSpot={activeSpot}
        />
      </div>

      <AnimatePresence>
        {activeSpot && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 z-[900] md:hidden"
              onClick={handleCloseSidebar}
            />
            <div className="fixed bottom-0 left-0 right-0 z-[950] md:hidden max-h-[80vh] overflow-y-auto">
              <Sidebar data={activeSpot} onClose={handleCloseSidebar} />
            </div>
            <div className="hidden md:block">
              <Sidebar data={activeSpot} onClose={handleCloseSidebar} />
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

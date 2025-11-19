
import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {Calendar, MapPin, Camera, Filter, X} from 'lucide-react'
import { lumi } from '../lib/lumi'
import toast from 'react-hot-toast'

interface GalleryItem {
  _id: string
  title: string
  description?: string
  image_url: string
  event_type: string
  event_date?: string
  location?: string
  photographer?: string
  featured: boolean
  tags: string[]
  created_at: string
}

const Gallery: React.FC = () => {
  const [gallery, setGallery] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedType, setSelectedType] = useState('all')
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null)

  const eventTypes = [
    { value: 'all', label: 'Todos' },
    { value: 'aula', label: 'Aulas' },
    { value: 'evento', label: 'Eventos' },
    { value: 'formatura', label: 'Formatura' },
    { value: 'visita', label: 'Visitas' },
    { value: 'projeto', label: 'Projetos' },
    { value: 'social', label: 'Social' }
  ]

  const fetchGallery = async () => {
    try {
      setLoading(true)
      const { list } = await lumi.entities.gallery.list({
        sort: { created_at: -1 }
      })
      setGallery(list || [])
    } catch (error) {
      console.error('Failed to fetch gallery:', error)
      toast.error('Erro ao carregar galeria')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchGallery()
  }, [])

  const filteredGallery = gallery.filter(item => {
    return selectedType === 'all' || item.event_type === selectedType
  })

  if (loading) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      {/* Header */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Galeria de Fotos</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Momentos marcantes da jornada da turma DEV-Castello. Cada foto conta uma parte 
              da nossa história de aprendizado, crescimento e conquistas.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-6 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="flex flex-wrap gap-2">
              {eventTypes.map(type => (
                <button
                  key={type.value}
                  onClick={() => setSelectedType(type.value)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedType === type.value
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredGallery.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Nenhuma foto encontrada</p>
            </div>
          ) : (
            <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
              {filteredGallery.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="break-inside-avoid bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
                  onClick={() => setLightboxImage(item)}
                >
                  <div className="relative">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                    
                    {item.featured && (
                      <div className="absolute top-3 left-3 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-medium">
                        Destaque
                      </div>
                    )}
                    
                    <div className="absolute top-3 right-3 bg-black/50 text-white px-2 py-1 rounded text-xs">
                      {eventTypes.find(t => t.value === item.event_type)?.label}
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                    
                    {item.description && (
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
                    )}

                    <div className="space-y-2 text-xs text-gray-500">
                      {item.event_date && (
                        <div className="flex items-center">
                          <Calendar size={12} className="mr-2" />
                          <span>{new Date(item.event_date).toLocaleDateString()}</span>
                        </div>
                      )}
                      
                      {item.location && (
                        <div className="flex items-center">
                          <MapPin size={12} className="mr-2" />
                          <span>{item.location}</span>
                        </div>
                      )}
                      
                      {item.photographer && (
                        <div className="flex items-center">
                          <Camera size={12} className="mr-2" />
                          <span>{item.photographer}</span>
                        </div>
                      )}
                    </div>

                    {/* Tags */}
                    {item.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {item.tags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                          >
                            #{tag}
                          </span>
                        ))}
                        {item.tags.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                            +{item.tags.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
          >
            <X size={32} />
          </button>

          <div 
            className="max-w-4xl max-h-[90vh] bg-white rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage.image_url}
              alt={lightboxImage.title}
              className="w-full h-auto max-h-[60vh] object-contain"
            />
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">{lightboxImage.title}</h3>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {eventTypes.find(t => t.value === lightboxImage.event_type)?.label}
                </span>
              </div>
              
              {lightboxImage.description && (
                <p className="text-gray-700 mb-4">{lightboxImage.description}</p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                {lightboxImage.event_date && (
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-2 text-blue-600" />
                    <span>{new Date(lightboxImage.event_date).toLocaleDateString()}</span>
                  </div>
                )}
                
                {lightboxImage.location && (
                  <div className="flex items-center">
                    <MapPin size={16} className="mr-2 text-blue-600" />
                    <span>{lightboxImage.location}</span>
                  </div>
                )}
                
                {lightboxImage.photographer && (
                  <div className="flex items-center">
                    <Camera size={16} className="mr-2 text-blue-600" />
                    <span>{lightboxImage.photographer}</span>
                  </div>
                )}
              </div>

              {/* Tags */}
              {lightboxImage.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {lightboxImage.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default Gallery

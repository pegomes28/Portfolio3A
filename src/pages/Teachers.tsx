
import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {Mail, Linkedin, Building} from 'lucide-react'
import { lumi } from '../lib/lumi'
import toast from 'react-hot-toast'

interface Teacher {
  _id: string
  name: string
  institution: string
  subject: string
  photo_url?: string
  bio?: string
  email?: string
  linkedin?: string
  active: boolean
}

const Teachers: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedInstitution, setSelectedInstitution] = useState('all')

  const fetchTeachers = async () => {
    try {
      setLoading(true)
      const { list } = await lumi.entities.teachers.list({
        filter: { active: true },
        sort: { institution: 1, name: 1 }
      })
      setTeachers(list || [])
    } catch (error) {
      console.error('Failed to fetch teachers:', error)
      toast.error('Erro ao carregar professores')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTeachers()
  }, [])

  const filteredTeachers = teachers.filter(teacher => {
    return selectedInstitution === 'all' || teacher.institution === selectedInstitution
  })

  const senaiTeachers = filteredTeachers.filter(t => t.institution === 'SENAI')
  const castelloTeachers = filteredTeachers.filter(t => t.institution === 'Castello Branco')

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
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Nossos Professores</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conheça todos os integrantes da 3ª série A e seus professores que fizeram esse fim de ciclo o melhor possível *frase de placeholder, quando a internet voltar eu faço uma melhor*.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-6 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="flex space-x-4">
              {[
                { value: 'all', label: 'Todos', color: 'bg-gray-600' },
                { value: 'SENAI', label: 'Alunos', color: 'bg-red-600' },
                { value: 'Castello Branco', label: 'Professores', color: 'bg-blue-600' }
              ].map(option => (
                <button
                  key={option.value}
                  onClick={() => setSelectedInstitution(option.value)}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                    selectedInstitution === option.value
                      ? `${option.color} text-white`
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SENAI Teachers */}
      {(selectedInstitution === 'all' || selectedInstitution === 'SENAI') && senaiTeachers.length > 0 && (
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center mb-4">
                <Building className="w-8 h-8 text-red-600 mr-3" />
                <h2 className="text-3xl font-bold text-red-600">Alunos</h2>
              </div>
              <p className="text-gray-600">
                As cobaias desse experimento muito bem-sucedido!
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {senaiTeachers.map((teacher, index) => (
                <motion.div
                  key={teacher._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="relative">
                    <div className="h-48 bg-gradient-to-br from-red-500 to-red-600">
                      {teacher.photo_url ? (
                        <img
                          src={teacher.photo_url}
                          alt={teacher.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white">
                          <span className="text-4xl font-bold">
                            {teacher.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Aluno
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{teacher.name}</h3>
                    <p className="text-red-600 font-medium mb-3">{teacher.subject}</p>
                    
                    {teacher.bio && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{teacher.bio}</p>
                    )}

                    <div className="flex space-x-3">
                      {teacher.email && (
                        <a
                          href={`mailto:${teacher.email}`}
                          className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                          title="Email"
                        >
                          <Mail size={16} />
                        </a>
                      )}
                      {teacher.linkedin && (
                        <a
                          href={teacher.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                          title="LinkedIn"
                        >
                          <Linkedin size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Castello Branco Teachers */}
      {(selectedInstitution === 'all' || selectedInstitution === 'Castello Branco') && castelloTeachers.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center mb-4">
                <Building className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-3xl font-bold text-blue-600">Professores</h2>
              </div>
              <p className="text-gray-600">
                Os responsáveis pela evolução de cada um de seus alunos.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {castelloTeachers.map((teacher, index) => (
                <motion.div
                  key={teacher._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-100"
                >
                  <div className="relative">
                    <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-600">
                      {teacher.photo_url ? (
                        <img
                          src={teacher.photo_url}
                          alt={teacher.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white">
                          <span className="text-4xl font-bold">
                            {teacher.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Professor
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{teacher.name}</h3>
                    <p className="text-blue-600 font-medium mb-3">{teacher.subject}</p>
                    
                    {teacher.bio && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{teacher.bio}</p>
                    )}

                    <div className="flex space-x-3">
                      {teacher.email && (
                        <a
                          href={`mailto:${teacher.email}`}
                          className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                          title="Email"
                        >
                          <Mail size={16} />
                        </a>
                      )}
                      {teacher.linkedin && (
                        <a
                          href={teacher.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                          title="LinkedIn"
                        >
                          <Linkedin size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gratitude Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6">Nosso Agradecimento</h2>
            <p className="text-xl text-gray-100 mb-8">
              A todos os professores que dedicaram seu tempo, conhecimento e paixão para formar 
              a primeira turma DEV-Castello. Vocês foram fundamentais para o sucesso desta 
              parceria única entre SENAI e Castello Branco.
            </p>
            <div className="text-lg font-medium">
              Com gratidão, Turma DEV-Castello 2024-2025
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Teachers


import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {Plus, Search, Filter, Github, ExternalLink, Play, Edit, Trash2} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { lumi } from '../lib/lumi'
import toast from 'react-hot-toast'


interface Project {
  _id: string
  title: string
  description: string
  student_name: string
  student_id?: string
  technologies: string[]
  project_type: string
  video_url?: string
  image_urls?: string[]
  github_url?: string
  demo_url?: string
  featured: boolean
  status: string
  created_at: string
}

const Works: React.FC = () => {
  const { user, isAuthenticated, signIn } = useAuth()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)

  const projectTypes = [
    { value: 'all', label: 'Todos' },
    { value: 'frontend', label: 'Frontend' },
    { value: 'backend', label: 'Backend' },
    { value: 'mobile', label: 'Mobile' },
    { value: 'iot', label: 'IoT' },
    { value: 'database', label: 'Banco de Dados' },
    { value: 'fullstack', label: 'Fullstack' }
  ]

  const fetchProjects = async () => {
    try {
      setLoading(true)
      // Log full response to help debug possible shape differences (list vs data etc.)
      const resp: any = await lumi.entities.projects.list({
        sort: { created_at: -1 }
      })
      console.debug('[Works] lumi.entities.projects.list response:', resp)

      // Some SDKs return { list } and others return { data } or similar. Try common shapes.
      const listAny: any = resp?.list ?? resp?.data ?? resp
      if (Array.isArray(listAny)) {
        setProjects(listAny as Project[])
      } else if (listAny && Array.isArray(listAny.list)) {
        setProjects(listAny.list as Project[])
      } else {
        // If nothing is found, log for inspection and set empty array to avoid crashes
        console.warn('[Works] Unexpected projects shape, setting empty list:', listAny)
        setProjects([])
      }
    } catch (error) {
      console.error('Failed to fetch projects:', error)
      toast.error('Erro ao carregar projetos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.student_name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === 'all' || project.project_type === selectedType
    return matchesSearch && matchesType
  })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    
    const projectData = {
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      student_name: user?.userName || formData.get('student_name') as string,
      student_id: user?.userId,
      technologies: (formData.get('technologies') as string).split(',').map(t => t.trim()),
      project_type: formData.get('project_type') as string,
      video_url: formData.get('video_url') as string,
      github_url: formData.get('github_url') as string,
      demo_url: formData.get('demo_url') as string,
      featured: formData.get('featured') === 'on',
      status: 'published',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    try {
      if (editingProject) {
        await lumi.entities.projects.update(editingProject._id, projectData)
        toast.success('Projeto atualizado com sucesso!')
      } else {
        await lumi.entities.projects.create(projectData)
        toast.success('Projeto criado com sucesso!')
      }
      
      setShowForm(false)
      setEditingProject(null)
      fetchProjects()
    } catch (error) {
      console.error('Failed to save project:', error)
      toast.error('Erro ao salvar projeto')
    }
  }

  const handleDelete = async (projectId: string, title: string) => {
    if (!confirm(`Tem certeza que deseja excluir o projeto "${title}"?`)) return

    try {
      await lumi.entities.projects.delete(projectId)
      toast.success('Projeto excluído com sucesso!')
      fetchProjects()
    } catch (error) {
      console.error('Failed to delete project:', error)
      toast.error('Erro ao excluir projeto')
    }
  }

  const canEditProject = (project: Project) => {
    return isAuthenticated && (user?.userRole === 'ADMIN' || project.student_id === user?.userId)
  }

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
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Projetos</h1>
              <p className="text-gray-600">
                Explore os projetos desenvolvidos pela turma DEV-Castello
              </p>
            </div>
            
            {isAuthenticated ? (
              <button
                onClick={() => {
                  setEditingProject(null)
                  setShowForm(true)
                }}
                className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus size={20} />
                <span>Novo Projeto</span>
              </button>
            ) : (
              <button
                onClick={signIn}
                className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus size={20} />
                <span>Entrar para Adicionar</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar projetos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            {/* Type Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {projectTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Nenhum projeto encontrado</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  {/* Project Image */}
                  <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600">
                    {project.image_urls && project.image_urls[0] ? (
                      <img
                        src={project.image_urls[0]}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white">
                        <span className="text-6xl font-bold opacity-50">
                          {project.title.charAt(0)}
                        </span>
                      </div>
                    )}
                    
                    {project.featured && (
                      <div className="absolute top-4 left-4 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-medium">
                        Destaque
                      </div>
                    )}
                    
                    {canEditProject(project) && (
                      <div className="absolute top-4 right-4 flex space-x-2">
                        <button
                          onClick={() => {
                            setEditingProject(project)
                            setShowForm(true)
                          }}
                          className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(project._id, project.title)}
                          className="p-2 bg-black/50 text-white rounded-lg hover:bg-red-600 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        {projectTypes.find(t => t.value === project.project_type)?.label}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>
                    
                    <div className="mb-4">
                      <p className="text-sm text-gray-500 mb-2">Desenvolvido por:</p>
                      <p className="font-medium text-gray-900">{project.student_name}</p>
                    </div>
                    
                    {/* Technologies */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 3).map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Links */}
                    <div className="flex space-x-3">
                      {project.video_url && (
                        <a
                          href={project.video_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1 text-red-600 hover:text-red-700 text-sm"
                        >
                          <Play size={16} />
                          <span>Vídeo</span>
                        </a>
                      )}
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1 text-gray-600 hover:text-gray-700 text-sm"
                        >
                          <Github size={16} />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.demo_url && (
                        <a
                          href={project.demo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm"
                        >
                          <ExternalLink size={16} />
                          <span>Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Project Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-6">
                {editingProject ? 'Editar Projeto' : 'Novo Projeto'}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Título *
                  </label>
                  <input
                    name="title"
                    type="text"
                    required
                    defaultValue={editingProject?.title || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descrição *
                  </label>
                  <textarea
                    name="description"
                    required
                    rows={4}
                    defaultValue={editingProject?.description || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                {!isAuthenticated && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome do Estudante *
                    </label>
                    <input
                      name="student_name"
                      type="text"
                      required
                      defaultValue={editingProject?.student_name || ''}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tecnologias * (separadas por vírgula)
                  </label>
                  <input
                    name="technologies"
                    type="text"
                    required
                    placeholder="React, Node.js, MongoDB"
                    defaultValue={editingProject?.technologies.join(', ') || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo do Projeto *
                  </label>
                  <select
                    name="project_type"
                    required
                    defaultValue={editingProject?.project_type || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Selecione o tipo</option>
                    {projectTypes.slice(1).map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    URL do Vídeo
                  </label>
                  <input
                    name="video_url"
                    type="url"
                    defaultValue={editingProject?.video_url || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    URL do GitHub
                  </label>
                  <input
                    name="github_url"
                    type="url"
                    defaultValue={editingProject?.github_url || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    URL da Demo
                  </label>
                  <input
                    name="demo_url"
                    type="url"
                    defaultValue={editingProject?.demo_url || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div className="flex items-center">
                  <input
                    name="featured"
                    type="checkbox"
                    defaultChecked={editingProject?.featured || false}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-700">
                    Projeto em destaque
                  </label>
                </div>
                
                <div className="flex space-x-4 pt-6">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {editingProject ? 'Atualizar' : 'Criar'} Projeto
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setEditingProject(null)
                    }}
                    className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Works

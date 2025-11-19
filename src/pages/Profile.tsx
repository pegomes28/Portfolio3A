
import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {User, Mail, Github, Linkedin, Globe, Edit, Save, X} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { lumi } from '../lib/lumi'
import toast from 'react-hot-toast'

interface UserProfile {
  _id?: string
  user_id: string
  display_name?: string
  bio?: string
  avatar_url?: string
  github_url?: string
  linkedin_url?: string
  portfolio_url?: string
  skills: string[]
  interests: string[]
  graduation_year?: number
  course?: string
  created_at?: string
  updated_at?: string
}

const Profile: React.FC = () => {
  const { user, isAuthenticated, signIn } = useAuth()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [userProjects, setUserProjects] = useState([])

  const fetchProfile = async () => {
    if (!user?.userId) return

    try {
      setLoading(true)
      
      // Try to get existing profile
      const { list } = await lumi.entities.user_profiles.list({
        filter: { user_id: user.userId }
      })
      
      if (list && list.length > 0) {
        setProfile(list[0])
      } else {
        // Create default profile
        const defaultProfile: UserProfile = {
          user_id: user.userId,
          display_name: user.userName,
          bio: '',
          skills: [],
          interests: [],
          course: 'Desenvolvimento de Sistemas',
          graduation_year: 2025,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
        setProfile(defaultProfile)
      }

      // Fetch user's projects
      const { list: projects } = await lumi.entities.projects.list({
        filter: { student_id: user.userId },
        sort: { created_at: -1 }
      })
      setUserProjects(projects || [])

    } catch (error) {
      console.error('Failed to fetch profile:', error)
      toast.error('Erro ao carregar perfil')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isAuthenticated && user) {
      fetchProfile()
    } else {
      setLoading(false)
    }
  }, [isAuthenticated, user])

  const handleSaveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!user?.userId || !profile) return

    const formData = new FormData(event.currentTarget)
    
    const profileData: UserProfile = {
      ...profile,
      display_name: formData.get('display_name') as string,
      bio: formData.get('bio') as string,
      avatar_url: formData.get('avatar_url') as string,
      github_url: formData.get('github_url') as string,
      linkedin_url: formData.get('linkedin_url') as string,
      portfolio_url: formData.get('portfolio_url') as string,
      skills: (formData.get('skills') as string).split(',').map(s => s.trim()).filter(s => s),
      interests: (formData.get('interests') as string).split(',').map(i => i.trim()).filter(i => i),
      graduation_year: parseInt(formData.get('graduation_year') as string) || 2025,
      course: formData.get('course') as string,
      updated_at: new Date().toISOString()
    }

    try {
      if (profile._id) {
        // Update existing profile
        await lumi.entities.user_profiles.update(profile._id, profileData)
        toast.success('Perfil atualizado com sucesso!')
      } else {
        // Create new profile
        const newProfile = await lumi.entities.user_profiles.create(profileData)
        setProfile(newProfile)
        toast.success('Perfil criado com sucesso!')
      }
      
      setEditing(false)
      fetchProfile()
    } catch (error) {
      console.error('Failed to save profile:', error)
      toast.error('Erro ao salvar perfil')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Acesso Restrito</h2>
          <p className="text-gray-600 mb-8">Você precisa estar logado para acessar seu perfil.</p>
          <button
            onClick={signIn}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Fazer Login
          </button>
        </div>
      </div>
    )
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden mb-8"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-32"></div>
          
          <div className="relative px-6 pb-6">
            <div className="flex flex-col md:flex-row md:items-end md:space-x-6">
              {/* Avatar */}
              <div className="relative -mt-16 mb-4 md:mb-0">
                <div className="w-32 h-32 bg-white rounded-full border-4 border-white shadow-lg overflow-hidden">
                  {profile?.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt={profile.display_name || user?.userName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <User size={48} className="text-gray-400" />
                    </div>
                  )}
                </div>
              </div>

              {/* Basic Info */}
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                      {profile?.display_name || user?.userName}
                    </h1>
                    <p className="text-gray-600 flex items-center">
                      <Mail size={16} className="mr-2" />
                      {user?.email}
                    </p>
                    {profile?.course && (
                      <p className="text-blue-600 font-medium">
                        {profile.course} - {profile.graduation_year}
                      </p>
                    )}
                  </div>
                  
                  <button
                    onClick={() => setEditing(!editing)}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {editing ? <X size={16} /> : <Edit size={16} />}
                    <span>{editing ? 'Cancelar' : 'Editar'}</span>
                  </button>
                </div>

                {profile?.bio && (
                  <p className="text-gray-700 mt-4">{profile.bio}</p>
                )}

                {/* Social Links */}
                <div className="flex space-x-4 mt-4">
                  {profile?.github_url && (
                    <a
                      href={profile.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {profile?.linkedin_url && (
                    <a
                      href={profile.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      <Linkedin size={20} />
                    </a>
                  )}
                  {profile?.portfolio_url && (
                    <a
                      href={profile.portfolio_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:text-green-700 transition-colors"
                    >
                      <Globe size={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Edit Form */}
        {editing && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Editar Perfil</h2>
            
            <form onSubmit={handleSaveProfile} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome de Exibição
                  </label>
                  <input
                    name="display_name"
                    type="text"
                    defaultValue={profile?.display_name || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    URL do Avatar
                  </label>
                  <input
                    name="avatar_url"
                    type="url"
                    defaultValue={profile?.avatar_url || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Biografia
                </label>
                <textarea
                  name="bio"
                  rows={4}
                  defaultValue={profile?.bio || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Curso
                  </label>
                  <input
                    name="course"
                    type="text"
                    defaultValue={profile?.course || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ano de Formatura
                  </label>
                  <input
                    name="graduation_year"
                    type="number"
                    min="2020"
                    max="2030"
                    defaultValue={profile?.graduation_year || 2025}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Habilidades (separadas por vírgula)
                </label>
                <input
                  name="skills"
                  type="text"
                  placeholder="React, Node.js, Python, MongoDB"
                  defaultValue={profile?.skills.join(', ') || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Interesses (separados por vírgula)
                </label>
                <input
                  name="interests"
                  type="text"
                  placeholder="Frontend, Backend, Mobile, IA"
                  defaultValue={profile?.interests.join(', ') || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    GitHub URL
                  </label>
                  <input
                    name="github_url"
                    type="url"
                    defaultValue={profile?.github_url || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    LinkedIn URL
                  </label>
                  <input
                    name="linkedin_url"
                    type="url"
                    defaultValue={profile?.linkedin_url || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Portfólio URL
                  </label>
                  <input
                    name="portfolio_url"
                    type="url"
                    defaultValue={profile?.portfolio_url || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Save size={16} />
                  <span>Salvar</span>
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* Skills & Interests */}
        {!editing && profile && (profile.skills.length > 0 || profile.interests.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {profile.skills.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Habilidades</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {profile.interests.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Interesses</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.interests.map((interest, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* User Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">Meus Projetos</h3>
            <a
              href="/works"
              className="text-blue-600 hover:text-blue-700 transition-colors"
            >
              Ver todos
            </a>
          </div>

          {userProjects.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">Nenhum projeto encontrado</p>
              <a
                href="/works"
                className="inline-block mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Adicionar Primeiro Projeto
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {userProjects.slice(0, 4).map((project: any) => (
                <div
                  key={project._id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <h4 className="font-semibold text-gray-900 mb-2">{project.title}</h4>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default Profile

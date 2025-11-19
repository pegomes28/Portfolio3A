
import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {Plus, Search, ChevronDown, ChevronUp, ThumbsUp, MessageCircleDashed as MessageCircle, Filter} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { lumi } from '../lib/lumi'
import toast from 'react-hot-toast'

interface FAQ {
  _id: string
  question: string
  answer?: string
  category: string
  author_name: string
  author_id?: string
  answerer_name?: string
  answerer_id?: string
  status: string
  votes: number
  tags: string[]
  created_at: string
  answered_at?: string
}

const FAQ: React.FC = () => {
  const { user, isAuthenticated, signIn } = useAuth()
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [answerForm, setAnswerForm] = useState<string | null>(null)

  const categories = [
    { value: 'all', label: 'Todas' },
    { value: 'technical', label: 'Técnicas' },
    { value: 'academic', label: 'Acadêmicas' },
    { value: 'career', label: 'Carreira' },
    { value: 'general', label: 'Gerais' }
  ]

  const fetchFAQs = async () => {
    try {
      setLoading(true)
      const { list } = await lumi.entities.faq.list({
        sort: { created_at: -1 }
      })
      setFaqs(list || [])
    } catch (error) {
      console.error('Failed to fetch FAQs:', error)
      toast.error('Erro ao carregar perguntas')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFAQs()
  }, [])

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (faq.answer && faq.answer.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleSubmitQuestion = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    
    const questionData = {
      question: formData.get('question') as string,
      category: formData.get('category') as string,
      author_name: user?.userName || formData.get('author_name') as string,
      author_id: user?.userId,
      status: 'pending',
      votes: 0,
      tags: (formData.get('tags') as string).split(',').map(t => t.trim()).filter(t => t),
      created_at: new Date().toISOString()
    }

    try {
      await lumi.entities.faq.create(questionData)
      toast.success('Pergunta enviada com sucesso!')
      setShowForm(false)
      fetchFAQs()
    } catch (error) {
      console.error('Failed to submit question:', error)
      toast.error('Erro ao enviar pergunta')
    }
  }

  const handleSubmitAnswer = async (event: React.FormEvent<HTMLFormElement>, faqId: string) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    
    const answerData = {
      answer: formData.get('answer') as string,
      answerer_name: user?.userName || 'Anônimo',
      answerer_id: user?.userId,
      status: 'answered',
      answered_at: new Date().toISOString()
    }

    try {
      await lumi.entities.faq.update(faqId, answerData)
      toast.success('Resposta adicionada com sucesso!')
      setAnswerForm(null)
      fetchFAQs()
    } catch (error) {
      console.error('Failed to submit answer:', error)
      toast.error('Erro ao enviar resposta')
    }
  }

  const handleVote = async (faqId: string, currentVotes: number) => {
    try {
      await lumi.entities.faq.update(faqId, { votes: currentVotes + 1 })
      setFaqs(prev => prev.map(faq => 
        faq._id === faqId ? { ...faq, votes: currentVotes + 1 } : faq
      ))
      toast.success('Voto registrado!')
    } catch (error) {
      console.error('Failed to vote:', error)
      toast.error('Erro ao votar')
    }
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
              <h1 className="text-4xl font-bold text-gray-900 mb-2">FAQ</h1>
              <p className="text-gray-600">
                Perguntas e respostas da comunidade DEV-Castello
              </p>
            </div>
            
            {isAuthenticated ? (
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus size={20} />
                <span>Nova Pergunta</span>
              </button>
            ) : (
              <button
                onClick={signIn}
                className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus size={20} />
                <span>Entrar para Perguntar</span>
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
                placeholder="Buscar perguntas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>{category.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Nenhuma pergunta encontrada</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredFAQs.map((faq, index) => (
                <motion.div
                  key={faq._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                >
                  {/* Question */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            faq.category === 'technical' ? 'bg-blue-100 text-blue-800' :
                            faq.category === 'academic' ? 'bg-green-100 text-green-800' :
                            faq.category === 'career' ? 'bg-purple-100 text-purple-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {categories.find(c => c.value === faq.category)?.label}
                          </span>
                          
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            faq.status === 'answered' ? 'bg-green-100 text-green-800' :
                            faq.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {faq.status === 'answered' ? 'Respondida' : 
                             faq.status === 'pending' ? 'Pendente' : 'Fechada'}
                          </span>
                        </div>
                        
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {faq.question}
                        </h3>
                        
                        <div className="flex items-center text-sm text-gray-500 space-x-4">
                          <span>Por: {faq.author_name}</span>
                          <span>{new Date(faq.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => setExpandedFAQ(expandedFAQ === faq._id ? null : faq._id)}
                        className="ml-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        {expandedFAQ === faq._id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </button>
                    </div>

                    {/* Tags */}
                    {faq.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {faq.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => handleVote(faq._id, faq.votes)}
                        className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <ThumbsUp size={16} />
                        <span>{faq.votes}</span>
                      </button>
                      
                      {faq.status === 'pending' && isAuthenticated && (
                        <button
                          onClick={() => setAnswerForm(answerForm === faq._id ? null : faq._id)}
                          className="flex items-center space-x-1 text-gray-600 hover:text-green-600 transition-colors"
                        >
                          <MessageCircle size={16} />
                          <span>Responder</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Expanded Content */}
                  {expandedFAQ === faq._id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t bg-gray-50"
                    >
                      {/* Answer */}
                      {faq.answer && (
                        <div className="p-6">
                          <h4 className="font-semibold text-gray-900 mb-2">Resposta:</h4>
                          <p className="text-gray-700 mb-4">{faq.answer}</p>
                          {faq.answerer_name && (
                            <div className="text-sm text-gray-500">
                              Respondido por: {faq.answerer_name}
                              {faq.answered_at && ` em ${new Date(faq.answered_at).toLocaleDateString()}`}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Answer Form */}
                      {answerForm === faq._id && faq.status === 'pending' && (
                        <div className="p-6 border-t">
                          <h4 className="font-semibold text-gray-900 mb-4">Sua Resposta:</h4>
                          <form onSubmit={(e) => handleSubmitAnswer(e, faq._id)}>
                            <textarea
                              name="answer"
                              required
                              rows={4}
                              placeholder="Digite sua resposta..."
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 mb-4"
                            />
                            <div className="flex space-x-3">
                              <button
                                type="submit"
                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                              >
                                Enviar Resposta
                              </button>
                              <button
                                type="button"
                                onClick={() => setAnswerForm(null)}
                                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                              >
                                Cancelar
                              </button>
                            </div>
                          </form>
                        </div>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Question Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-6">Nova Pergunta</h2>
              
              <form onSubmit={handleSubmitQuestion} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pergunta *
                  </label>
                  <textarea
                    name="question"
                    required
                    rows={4}
                    placeholder="Digite sua pergunta..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Categoria *
                  </label>
                  <select
                    name="category"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Selecione uma categoria</option>
                    {categories.slice(1).map(category => (
                      <option key={category.value} value={category.value}>{category.label}</option>
                    ))}
                  </select>
                </div>
                
                {!isAuthenticated && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Seu Nome *
                    </label>
                    <input
                      name="author_name"
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tags (separadas por vírgula)
                  </label>
                  <input
                    name="tags"
                    type="text"
                    placeholder="react, javascript, backend"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div className="flex space-x-4 pt-6">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Enviar Pergunta
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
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

export default FAQ

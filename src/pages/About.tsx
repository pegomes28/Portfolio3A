
import React from 'react'
import { motion } from 'framer-motion'
import {Award, Users, Target, Lightbulb, Building, BookOpen} from 'lucide-react'

const About: React.FC = () => {
  const achievements = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "30+ Alunos",
      description: "Formados na primeira turma"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "100+ Projetos",
      description: "Desenvolvidos durante o curso"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "95% Empregabilidade",
      description: "Taxa de inserção no mercado"
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "50+ Tecnologias",
      description: "Abordadas no currículo"
    }
  ]

  const timeline = [
    {
      year: "Fev 2024",
      title: "Início de uma Jornada",
      description: "Formação da primeira turma técnica de Desenvolvimento de Sistemas com alunos minuciosamente selecionados do 2º ano do Ensino Médio do Ensino Público "
    },
    {
      year: "Fev 2024",
      title: "Primeira Turma",
      description: "Início das aulas da turma DEV-Castello com 30 alunos selecionados."
    },
    {
      year: "Jul 2024",
      title: "Projetos Práticos",
      description: "Desenvolvimento dos primeiros projetos práticos integrando conhecimentos técnicos e acadêmicos."
    },
    {
      year: "Dez 2024",
      title: "Formatura",
      description: "Conclusão da primeira turma com apresentação de projetos finais e cerimônia de formatura."
    }
  ]

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Sobre a <span className="text-red-600">Parceria</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Uma colaboração histórica que revoluciona o ensino de tecnologia no Brasil, 
              unindo a excelência técnica do SENAI com a formação acadêmica da Castello Branco.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                  {achievement.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Details */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* SENAI Details */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center mb-6">
                <Building className="w-8 h-8 text-red-600 mr-3" />
                <h2 className="text-3xl font-bold text-red-600">SENAI</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Missão</h3>
                  <p className="text-gray-700">
                    Promover a educação profissional e tecnológica, a inovação e a transferência 
                    de tecnologias industriais, contribuindo para elevar a competitividade da 
                    indústria brasileira.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Contribuição</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Infraestrutura tecnológica avançada</li>
                    <li>• Metodologia prática e aplicada</li>
                    <li>• Conexão com a indústria</li>
                    <li>• Certificação técnica reconhecida</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Castello Branco Details */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center mb-6">
                <BookOpen className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-3xl font-bold text-blue-600">Castello Branco</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Missão</h3>
                  <p className="text-gray-700">
                    Formar profissionais competentes e cidadãos conscientes, através de um ensino 
                    de qualidade que alie conhecimento técnico, formação humanística e 
                    responsabilidade social.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Contribuição</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Formação acadêmica sólida</li>
                    <li>• Desenvolvimento de soft skills</li>
                    <li>• Visão estratégica e empreendedora</li>
                    <li>• Rede de relacionamentos</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nossa Jornada</h2>
            <p className="text-xl text-gray-600">
              Marcos importantes da parceria SENAI/Castello Branco
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 transform md:-translate-x-0.5"></div>

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-blue-600 rounded-full transform md:-translate-x-1/2 z-10"></div>

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <div className="bg-white p-6 rounded-lg shadow-lg">
                    <div className="text-blue-600 font-bold text-lg mb-2">{item.year}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-700">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Momentos Marcantes</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Registros fotográficos dos principais eventos e conquistas da parceria
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                image: "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg",
                title: "Primeira Aula"
              },
              {
                image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
                title: "Apresentação de Projetos"
              },
              {
                image: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg",
                title: "Cerimônia de Formatura"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-lg shadow-lg group"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <a
              href="/gallery"
              className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Ver Galeria Completa
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About

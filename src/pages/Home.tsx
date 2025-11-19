
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {Code, Database, Smartphone, Cpu, Globe, Users} from 'lucide-react'
import oi9 from '../img/oi9.png'

const Home: React.FC = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null)

  const technologies = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Frontend",
      description: "React, Vue.js, HTML5, CSS3, JavaScript, TypeScript",
      details: "Desenvolvimento de interfaces modernas e responsivas utilizando as mais recentes tecnologias frontend. Foco em experiência do usuário e performance."
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Backend",
      description: "Node.js, Python, Java, APIs REST, Microserviços",
      details: "Construção de sistemas robustos e escaláveis no servidor. Arquiteturas modernas, segurança e integração com bancos de dados."
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile",
      description: "React Native, Flutter, Android, iOS",
      details: "Desenvolvimento de aplicativos móveis nativos e híbridos para Android e iOS, com foco em performance e usabilidade."
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "IoT",
      description: "Arduino, Raspberry Pi, Sensores, MQTT",
      details: "Internet das Coisas aplicada a soluções reais. Integração de hardware e software para automação e monitoramento."
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Banco de Dados",
      description: "MySQL, PostgreSQL, MongoDB, Redis",
      details: "Modelagem, otimização e administração de bancos relacionais e NoSQL. Foco em performance e integridade dos dados."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Sistemas Operacionais",
      description: "Windows, Linux, IOS e Android",
      details: "Aprendendo a utilizar diferentes sistemas operacionais com foco no conhecimento."
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `url(${oi9})`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="text-red-400">SENAI</span>
            <span className="mx-4">&</span>
            <span className="text-blue-400">Castello Branco</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-gray-200"
          >
            Desenvolvimento de Sistemas
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Uma parceria que une o melhor da formação técnica com uma Escola dedicada com seus alunos. Trazendo oportunidade única e especial para estudantes da rede pública
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#about"
              className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors"
            >
              Conheça a Parceria
            </a>
            <a
              href="/works"
              className="px-8 py-3 bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white rounded-lg font-semibold transition-colors"
            >
              Ver Projetos
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Uma Parceria Única</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dois anos de formação intensiva que combinam a tradição e excelência técnica do SENAI 
              com o ambiente acadêmico e incentivador da Escola Castello Branco.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* SENAI Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-xl shadow-lg"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mr-4">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-red-600">SENAI</h3>
              </div>
              <p className="text-gray-700 mb-4">
                O Serviço Nacional de Aprendizagem Industrial é referência em formação técnica no Brasil. 
                Com mais de 70 anos de experiência, oferece ensino prático e atualizado com as demandas do mercado.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Laboratórios modernos e equipamentos de ponta</li>
                <li>• Teachers com experiência industrial</li>
                <li>• Metodologia prática e aplicada</li>
                <li>• Conexão direta com o mercado de trabalho</li>
              </ul>
            </motion.div>

            {/* Castello Branco Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-xl shadow-lg"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-blue-600">Castello Branco</h3>
              </div>
              <p className="text-gray-700 mb-4">
                O Castello Branco é reconhecido pela qualidade do ensino e formação 
                dos seus alunos, impulsionando a nova geração ao futuro brilhante. 
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Teachers dedicados</li>
                <li>• Formação Educacional</li>
                <li>• Desenvolvimento Interpessoal</li>
                <li>• Deselvolvimento Intrapessoal</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Tecnologias Abordadas</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Um currículo completo que abrange todas as áreas do desenvolvimento de sistemas moderno.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer ${
                  expandedCard === index ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setExpandedCard(expandedCard === index ? null : index)}
              >
                <div className="text-blue-600 mb-4">{tech.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{tech.title}</h3>
                <p className="text-gray-600 mb-4">{tech.description}</p>
                
                {expandedCard === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-sm text-gray-700 border-t pt-4"
                  >
                    {tech.details}
                  </motion.div>
                )}
                
                <div className="text-sm text-blue-600 font-medium">
                  {expandedCard === index ? 'Clique para fechar' : 'Clique para saber mais'}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold mb-6"
          >
            Conheça Nossa Jornada
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl mb-8 text-gray-100"
          >
            Explore os projetos desenvolvidos, conheça nossos teachers e acompanhe 
            os momentos marcantes da nossa turma. Esse projeto é mais que um portifólio, é um memorial a todos os estudantes que fizeram parte dessa turma, uma lembrança da nossa história!.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="/works"
              className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Ver Projetos
            </a>
            <a
              href="/gallery"
              className="px-8 py-3 bg-transparent border-2 border-white hover:bg-white hover:text-blue-600 text-white rounded-lg font-semibold transition-colors"
            >
              Galeria de Fotos
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home

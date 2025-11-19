
import React from 'react'
import {Heart, ExternalLink} from 'lucide-react'

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* SENAI Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-red-400">SENAI</h3>
            <p className="text-gray-300 mb-4">
              Serviço Nacional de Aprendizagem Industrial - Formação técnica de excelência 
              em desenvolvimento de sistemas e outros.
            </p>
            <div className="flex items-center text-sm text-gray-400">
              <ExternalLink size={14} className="mr-2" />
              <span>https://sp.senai.br/unidade/limeira/</span> {/* lembrar de fazer o link funcionar */}
              
            </div>
          </div>

          {/* Castello Branco Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-blue-400">Castello Branco</h3>
            <p className="text-gray-300 mb-4">
              Escola Castello Branco - Ensino público gratuito, 
              formando personas corajosas e curiosas para explorar o futuro.
            </p>
            <div className="flex items-center text-sm text-gray-400">
              <ExternalLink size={14} className="mr-2" />
              <span>https://www.instagram.com/eecastellobranco/</span>
            </div>
          </div>

          {/* Partnership Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-green-400">Parceria</h3>
            <p className="text-gray-300 mb-4">
              Uma parceria que une o melhor da formação técnica e ensino público, criando profissionais únicos.
            </p>
            <div className="text-sm text-gray-400">
              <p>Turma DEV-Castello 3° A</p>
              <p>2024 - 2025</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 text-gray-400 mb-4 md:mb-0">
              <span>Feito com</span>
              <Heart size={16} className="text-red-500 fill-current" />
              <span>pelos estudantes Pedro Gomes e Rayssa Julio de Souza</span>
            </div>
            
            <div className="text-sm text-gray-500">
              © 2025 SENAI/Castello Branco. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

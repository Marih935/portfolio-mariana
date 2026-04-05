"use client";

import Link from 'next/link';
import { ArrowLeft, Palette, Type, LayoutGrid, LibraryBig } from 'lucide-react';

export default function GradusFlowCase() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#121212] text-neutral-800 dark:text-neutral-200 font-sans transition-colors duration-300 pb-24">
      
      {/* HEADER SIMPLIFICADO DE NAVEGAÇÃO */}
      <header className="sticky top-0 z-50 bg-neutral-50/80 dark:bg-[#121212]/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center">
          <Link 
            href="/#projetos" 
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
          >
            <ArrowLeft size={16} /> Voltar para o Portfólio
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 mt-12">
        
        {/* CABEÇALHO DO PROJETO */}
        <div className="mb-16">
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 text-xs font-semibold rounded-md border border-neutral-200 dark:border-neutral-700">UX/UI</span>
            <span className="px-3 py-1 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 text-xs font-semibold rounded-md border border-neutral-200 dark:border-neutral-700">PO</span>
            <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-semibold rounded-md border border-blue-100 dark:border-blue-800/50">Gov.br Design System</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-neutral-900 dark:text-neutral-50 flex items-center gap-3">
            GradusFlow: Gestão Acadêmica <LibraryBig className="text-blue-600 hidden md:block" size={40} />
          </h1>
          <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Uma plataforma acadêmica projetada para centralizar a comunicação entre alunos, orientadores e coordenadores do IFPE, adotando rigorosamente os padrões de usabilidade governamentais para garantir acessibilidade e familiaridade.
          </p>
        </div>

        {/* IMAGEM DE DESTAQUE (HERO) */}
        <div className="aspect-video bg-neutral-200 dark:bg-neutral-800 rounded-3xl overflow-hidden mb-20 border border-neutral-200 dark:border-neutral-800 shadow-sm">
          <img 
            src="/gradus-flow/Gradus-Flow-Home.png" 
            alt="Dashboard principal do GradusFlow" 
            className="w-full h-fit object-cover"
          />
        </div>

        {/* DESIGN SYSTEM: CORES E TIPOGRAFIA */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Paleta de Cores */}
          <div className="bg-white dark:bg-neutral-900 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-neutral-900 dark:text-neutral-50">
              <Palette className="text-blue-600" /> Padrão Gov.br
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-6">
              Como o projeto atende a uma instituição federal (IFPE), a paleta foi inteiramente baseada no Design System do Governo, garantindo que o usuário sinta a oficialidade e segurança institucional.
            </p>
            
            <div className="space-y-4">
              {/* Cor 1 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1351B4] shadow-sm border border-neutral-200 dark:border-neutral-700"></div>
                <div>
                  <p className="font-bold text-sm text-neutral-800 dark:text-neutral-200">Azul Padrão (Ação/Primária)</p>
                  <p className="text-xs text-neutral-500 font-mono">#1351B4</p>
                </div>
              </div>
              {/* Cor 2 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#333333] shadow-sm border border-neutral-200 dark:border-neutral-700"></div>
                <div>
                  <p className="font-bold text-sm text-neutral-800 dark:text-neutral-200">Cinza Escuro (Textos)</p>
                  <p className="text-xs text-neutral-500 font-mono">#333333</p>
                </div>
              </div>
              {/* Cor 3 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F2F5F8] shadow-sm border border-neutral-200 dark:border-neutral-700"></div>
                <div>
                  <p className="font-bold text-sm text-neutral-800 dark:text-neutral-200">Fundo Base (Superfície)</p>
                  <p className="text-xs text-neutral-500 font-mono">#F2F5F8</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tipografia e Ícones */}
          <div className="bg-white dark:bg-neutral-900 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-neutral-900 dark:text-neutral-50">
              <Type className="text-blue-600" /> Tipografia & Ícones
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-6">
              A fonte <span className="font-semibold text-neutral-800 dark:text-neutral-200">Rawline</span> foi aplicada para alinhar a identidade visual do sistema à linguagem de portais governamentais. Para a iconografia, adotei o <span className="font-semibold text-neutral-800 dark:text-neutral-200">Font Awesome</span>, mantendo a consistência dos símbolos já conhecidos pelos usuários de serviços públicos.
            </p>
            
            <div className="space-y-6">
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-widest font-semibold mb-1">Títulos (Rawline Bold)</p>
                {/* Estilo embutido apenas para visualização da tipografia no case */}
                <p className="text-3xl font-bold text-neutral-900 dark:text-neutral-100" style={{ fontFamily: 'Rawline, sans-serif' }}>Aa Bb Cc</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-widest font-semibold mb-1">Corpo do Texto (Rawline Regular)</p>
                <p className="text-base text-neutral-700 dark:text-neutral-300" style={{ fontFamily: 'Rawline, sans-serif' }}>
                  A rápida raposa marrom pula sobre o cão preguiçoso. 1234567890
                </p>
              </div>
            </div>
          </div>
          
        </section>

        {/* GALERIA DE TELAS */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-2 text-neutral-900 dark:text-neutral-50">
            <LayoutGrid className="text-blue-600" /> O Protótipo em Detalhes
          </h2>
          
          <div className="grid grid-cols-1 gap-12">
            
            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">1. O Fluxo de Login e Dashboard</h3>
              <p className="text-neutral-600 dark:text-neutral-400">Uma visão clara logo na entrada. Os cards superiores destacam as ações pendentes, reduzindo a carga cognitiva do usuário e seguindo a hierarquia de informação exigida por plataformas federais.</p>
              <div className="aspect-video bg-neutral-200 dark:bg-neutral-800 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
                <img src="/gradus-flow/Gradus-Flow-Login.png" alt="Tela de Login" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">2. Visão do Aluno: Meu TCC</h3>
              <p className="text-neutral-600 dark:text-neutral-400">Organização em abas para separar entregas, feedback do orientador e documentos anexos. O status da entrega é sempre visível através de componentes semânticos, facilitando o acompanhamento das etapas acadêmicas.</p>
              <div className="aspect-video bg-neutral-200 dark:bg-neutral-800 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
                <img src="/gradus-flow/Gradus-Flow-Meu-TCC.png" alt="Tela Meu TCC" className="w-full h-full object-cover" />
              </div>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
}
"use client";

import Link from 'next/link';
import { ArrowLeft, Palette, Type, LayoutGrid, Stethoscope } from 'lucide-react';

export default function ProntuarioCase() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#121212] text-neutral-800 dark:text-neutral-200 font-sans transition-colors duration-300 pb-24">
      
      {/* HEADER SIMPLIFICADO DE NAVEGAÇÃO */}
      <header className="sticky top-0 z-50 bg-neutral-50/80 dark:bg-[#121212]/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center">
          <Link 
            href="/#projetos" 
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-[#016C8C] dark:hover:text-[#A1CFEA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016C8C] rounded-sm"
          >
            <ArrowLeft size={16} /> Voltar para o Portfólio
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 mt-12">
        
        {/* CABEÇALHO DO PROJETO */}
        <div className="mb-16">
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 text-xs font-semibold rounded-md border border-neutral-200 dark:border-neutral-700">UX Research</span>
            <span className="px-3 py-1 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 text-xs font-semibold rounded-md border border-neutral-200 dark:border-neutral-700">Co-criação</span>
            <span className="px-3 py-1 bg-[#E8F4FA] dark:bg-[#101D30] text-[#016C8C] dark:text-[#A1CFEA] text-xs font-semibold rounded-md border border-[#A1CFEA] dark:border-[#193B59]">Health Tech</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-neutral-900 dark:text-neutral-50 flex items-center gap-3">
            Prontuário Digital <Stethoscope className="text-[#101D30] dark:text-[#A1CFEA] hidden md:block" size={40} />
          </h1>
          <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Desenvolvido em parceria direta com a coordenação de Enfermagem. O foco absoluto foi a segurança do paciente e a clareza da informação, traduzindo requisitos médicos rigorosos em uma arquitetura de dados à prova de falhas.
          </p>
        </div>

        {/* IMAGEM DE DESTAQUE (HERO) */}
        <div className="aspect-video bg-neutral-200 dark:bg-neutral-800 rounded-3xl overflow-hidden mb-20 border border-neutral-200 dark:border-neutral-800 shadow-sm">
          <img 
            src="/prontuario/Prontuario-Home.png" 
            alt="Visão geral do sistema de Prontuário Digital" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* DESIGN SYSTEM: CORES E TIPOGRAFIA */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Paleta de Cores */}
          <div className="bg-white dark:bg-neutral-900 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-neutral-900 dark:text-neutral-50">
              <Palette className="text-[#101D30] dark:text-[#A1CFEA]" /> Cores Clínicas
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-6">
              A interface exige baixa carga cognitiva. A paleta foi baseada em tons de azul profundo e claro, criando contraste forte para dados vitais, e cores semânticas claras para estados de alerta.
            </p>
            
            <div className="space-y-4">
              {/* Cor 1: Azul Escuro */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#101D30] shadow-sm border border-neutral-200 dark:border-neutral-700"></div>
                <div>
                  <p className="font-bold text-sm text-neutral-800 dark:text-neutral-200">Azul Escuro (Blue/01)</p>
                  <p className="text-xs text-neutral-500 font-mono">#101D30</p>
                </div>
              </div>
              {/* Cor 2: Azul Claro */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#A1CFEA] shadow-sm border border-neutral-200 dark:border-neutral-700"></div>
                <div>
                  <p className="font-bold text-sm text-neutral-800 dark:text-neutral-200">Azul Claro (Blue/07)</p>
                  <p className="text-xs text-neutral-500 font-mono">#A1CFEA</p>
                </div>
              </div>
              {/* Cor 3: Vermelho */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#CB312F] shadow-sm border border-neutral-200 dark:border-neutral-700"></div>
                <div>
                  <p className="font-bold text-sm text-neutral-800 dark:text-neutral-200">Vermelho (Red/01 - Alerta)</p>
                  <p className="text-xs text-neutral-500 font-mono">#CB312F</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tipografia e Ícones */}
          <div className="bg-white dark:bg-neutral-900 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-neutral-900 dark:text-neutral-50">
              <Type className="text-[#101D30] dark:text-[#A1CFEA]" /> Tipografia & Ícones
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-6">
              A fonte <span className="font-semibold text-neutral-800 dark:text-neutral-200">Inter</span> foi escolhida por sua excelente legibilidade em telas densas, evitando ambiguidades entre números e letras em prontuários. A iconografia ficou a cargo da biblioteca <span className="font-semibold text-neutral-800 dark:text-neutral-200">Solar Icons</span>, trazendo formas arredondadas e amigáveis que suavizam a interface clínica.
            </p>
            
            <div className="space-y-6">
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-widest font-semibold mb-1">Dados Vitais (Inter Bold)</p>
                {/* Estilo embutido apenas para visualização da tipografia no case */}
                <p className="text-3xl font-bold text-neutral-900 dark:text-neutral-100" style={{ fontFamily: 'Inter, sans-serif' }}>120/80 mmHg</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-widest font-semibold mb-1">Evolução de Enfermagem (Inter Regular)</p>
                <p className="text-base text-neutral-700 dark:text-neutral-300" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Paciente deu entrada no setor apresentando quadro estável, consciente e orientado em tempo e espaço.
                </p>
              </div>
            </div>
          </div>
          
        </section>

        {/* GALERIA DE TELAS */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-2 text-neutral-900 dark:text-neutral-50">
            <LayoutGrid className="text-[#101D30] dark:text-[#A1CFEA]" /> Dissecação do Fluxo
          </h2>
          
          <div className="grid grid-cols-1 gap-16">
            
            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">1. A Fase de Triagem</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                A tela de triagem exige velocidade. O layout foi estruturado com grandes áreas de toque (touch targets) e organização lógica dos sinais vitais para minimizar o tempo de inserção de dados sob pressão.
              </p>
              <div className="aspect-video bg-neutral-200 dark:bg-neutral-800 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-md">
                <img src="/prontuario/Prontuario-Triagem.png" alt="Tela de Triagem" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">2. O Prontuário Consolidado</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                A visão central do paciente reúne o histórico médico e a evolução clínica de forma cronológica. Hierarquia visual rigorosa foi aplicada para destacar alergias e medicações críticas imediatamente.
              </p>
              <div className="aspect-video bg-neutral-200 dark:bg-neutral-800 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-md">
                <img src="/prontuario/Prontuario-Prontuario.png" alt="Tela Principal do Prontuário" className="w-full h-full object-cover" />
              </div>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
}
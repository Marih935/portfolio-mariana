"use client";

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { ArrowRight, Code2, PenTool, LayoutTemplate, MapPin, ChevronLeft, ChevronRight, Moon, Sun } from 'lucide-react';
import Link from 'next/link';

const ProjectCarousel = ({ images }: { images: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const goToImage = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div 
      className="relative aspect-video bg-neutral-200 dark:bg-neutral-800 rounded-2xl overflow-hidden group shadow-sm"
      aria-roledescription="carousel"
      aria-label="Galeria de imagens do projeto"
    >
      <div aria-live="polite" aria-atomic="true" className="w-full h-full">
        <img 
          src={images[currentIndex]} 
          alt={`Tela do projeto ${currentIndex + 1} de ${images.length}`} 
          className="w-full h-fit object-cover transition-transform duration-500 group-hover:scale-105" 
        />
      </div>

      <div className="absolute inset-0 bg-black/5 dark:bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" aria-hidden="true"></div>

      <button 
        onClick={prevImage}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-neutral-50/90 dark:bg-neutral-800/90 text-neutral-800 dark:text-neutral-200 hover:bg-white dark:hover:bg-neutral-700 hover:scale-110 shadow-lg opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-300 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        aria-label="Ver imagem anterior"
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </button>

      <button 
        onClick={nextImage}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-neutral-50/90 dark:bg-neutral-800/90 text-neutral-800 dark:text-neutral-200 hover:bg-white dark:hover:bg-neutral-700 hover:scale-110 shadow-lg opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-300 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        aria-label="Ver próxima imagem"
      >
        <ChevronRight size={20} aria-hidden="true" />
      </button>

      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10" role="tablist" aria-label="Navegação de slides">
        {images.map((_, index) => (
          <button
            key={index}
            role="tab"
            aria-selected={index === currentIndex}
            aria-label={`Ir para a imagem ${index + 1}`}
            onClick={() => goToImage(index)}
            className={`h-2 rounded-full transition-all duration-300 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-800 ${
              index === currentIndex ? 'w-6 bg-emerald-500' : 'w-2 bg-neutral-200/80 dark:bg-neutral-500/80 hover:bg-white dark:hover:bg-neutral-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default function Home() {
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  
  const imagesGradusFlow = [
    "/gradus-flow/Gradus-Flow-Login.png",
    "/gradus-flow/Gradus-Flow-Home.png",
    "/gradus-flow/Gradus-Flow-Meu-TCC.png"
  ];

  const imagesProntuario = [
    "/prontuario/Prontuario-Home.png",
    "/prontuario/Prontuario-Triagem.png",
    "/prontuario/Prontuario-Prontuario.png"
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#121212] text-neutral-800 dark:text-neutral-200 font-sans selection:bg-emerald-200 dark:selection:bg-emerald-900 transition-colors duration-300">
      
      <a href="#conteudo-principal" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-emerald-600 text-neutral-50 px-4 py-2 rounded-md z-[100] font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 dark:focus:ring-offset-neutral-900">
        Pular para o conteúdo principal
      </a>

      {/* HEADER / NAVBAR */}
      <header className="sticky top-0 z-50 bg-neutral-50/80 dark:bg-[#121212]/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
          
          <div className="w-full md:w-auto flex justify-between items-center">
            <span className="font-bold text-xl tracking-tight text-neutral-800 dark:text-neutral-100" aria-label="Mariana Cavalcanti Logo">Mariana Cavalcanti<span className="text-emerald-600" aria-hidden="true">.</span></span>
            
            <div className="flex items-center gap-3 md:hidden">
              {mounted && (
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="p-2 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-300 dark:hover:bg-neutral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  aria-label="Alternar tema claro/escuro"
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </button>
              )}
              <a href="mailto:seuemail@exemplo.com" className="bg-neutral-800 dark:bg-neutral-200 text-neutral-50 dark:text-neutral-900 px-4 py-2 rounded-full text-sm font-medium hover:bg-emerald-600 dark:hover:bg-emerald-500 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
                Fale comigo
              </a>
            </div>
          </div>

          <nav className="w-full md:w-auto flex justify-center md:justify-end gap-8 text-sm font-medium text-neutral-600 dark:text-neutral-400" aria-label="Navegação principal">
            <a href="#projetos" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-neutral-900 focus-visible:text-emerald-600">Cases</a>
            <a href="#experiencia" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-neutral-900 focus-visible:text-emerald-600">Experiência</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-300 dark:hover:bg-neutral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                aria-label="Alternar tema claro/escuro"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}
            <a href="mailto:seuemail@exemplo.com" className="bg-neutral-800 dark:bg-neutral-200 text-neutral-50 dark:text-neutral-900 px-5 py-2 rounded-full text-sm font-medium hover:bg-emerald-600 dark:hover:bg-emerald-500 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
              Fale comigo
            </a>
          </div>
          
        </div>
      </header>

      <main id="conteudo-principal" className="max-w-5xl mx-auto px-6" tabIndex={-1}>
        
        {/* HERO SECTION */}
        <section className="py-24 md:py-32" aria-labelledby="hero-heading">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400 text-xs font-semibold mb-6 border border-emerald-200 dark:border-emerald-800/50">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true"></span>
            Disponível para novos desafios
          </div>
          <h1 id="hero-heading" className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6 text-balance text-neutral-800 dark:text-neutral-100">
            UX Designer criando a <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300">ponte perfeita</span> entre pessoas e soluções.
          </h1>
          <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-300 max-w-2xl mb-10 leading-relaxed text-balance">
            Com background em Engenharia de Software e olhar afiado para negócios (PO). Eu não desenho apenas telas bonitas; construo fluxos lógicos, viáveis e focados na conversão.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <a href="#projetos" className="flex items-center gap-2 bg-emerald-600 dark:bg-emerald-500 text-neutral-50 px-6 py-3 rounded-full font-medium hover:bg-emerald-700 dark:hover:bg-emerald-600 hover:scale-105 transition-all shadow-md shadow-emerald-200 dark:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900">
              Ver meus cases <ArrowRight size={18} aria-hidden="true" />
            </a>
            <div className="flex gap-4 ml-4">
              <a href="https://www.linkedin.com/in/mariana-cavalcanti-008475234" target="_blank" rel="noreferrer" aria-label="Acessar meu perfil no LinkedIn" className="p-3 bg-neutral-200 dark:bg-neutral-800 rounded-full hover:bg-neutral-300 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="https://github.com/Marih935" target="_blank" rel="noreferrer" aria-label="Acessar meu perfil no GitHub" className="p-3 bg-neutral-200 dark:bg-neutral-800 rounded-full hover:bg-neutral-300 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
            </div>
          </div>
        </section>

        {/* TOOLKIT & SKILLS */}
        <section className="py-16 border-y border-neutral-200 dark:border-neutral-800" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="sr-only">Minhas Habilidades</h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <li className="flex flex-col gap-3">
              <LayoutTemplate className="text-emerald-600 dark:text-emerald-400" size={32} aria-hidden="true" />
              <h3 className="font-bold text-lg text-neutral-800 dark:text-neutral-100">UX & Design Lógico</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">Mapeamento de jornadas, diagramas de fluxo, arquitetura de informação e documentação orientada à implementação.</p>
            </li>
            <li className="flex flex-col gap-3">
              <PenTool className="text-emerald-600 dark:text-emerald-400" size={32} aria-hidden="true" />
              <h3 className="font-bold text-lg text-neutral-800 dark:text-neutral-100">Prototipagem de Alta Fidelidade</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">Domínio de Figma e FigJam. Criação de Design Systems e testes de usabilidade estruturados.</p>
            </li>
            <li className="flex flex-col gap-3">
              <Code2 className="text-emerald-600 dark:text-emerald-400" size={32} aria-hidden="true" />
              <h3 className="font-bold text-lg text-neutral-800 dark:text-neutral-100">Viabilidade Técnica</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">Desenvolvimento Front-end (Next.js) e visão algorítmica para garantir que o design se conecte perfeitamente às APIs e regras de negócio.</p>
            </li>
          </ul>
        </section>

        {/* CASES DE ESTUDO */}
        <section id="projetos" className="py-24" aria-labelledby="cases-heading">
          <h2 id="cases-heading" className="text-3xl font-bold mb-12 flex items-center gap-3 text-neutral-800 dark:text-neutral-100">
            Projetos em Destaque
          </h2>
          
          <div className="flex flex-col gap-20">
            {/* Case 1: GradusFlow */}
            <article className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <ProjectCarousel images={imagesGradusFlow} />
              
              <div className="flex flex-col items-start">
                <div className="flex gap-2 mb-4" aria-label="Categorias do projeto">
                  <span className="px-3 py-1 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 text-xs font-semibold rounded-md border border-neutral-200 dark:border-neutral-700">UX/UI</span>
                  <span className="px-3 py-1 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 text-xs font-semibold rounded-md border border-neutral-200 dark:border-neutral-700">PO</span>
                  <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold rounded-md border border-emerald-100 dark:border-emerald-800/50">Front-end</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-neutral-800 dark:text-neutral-100">GradusFlow: Gestão Acadêmica</h3>
                <p className="text-neutral-600 dark:text-neutral-300 mb-6">Uma plataforma completa para gestão de TCCs. Atuei em todo o ciclo: da concepção de regras de negócio como Product Owner, passando pela prototipagem, até a implementação do front-end.</p>
                <Link href="/case/gradusflow" className="font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 flex items-center gap-1 hover:gap-3 transition-all rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-neutral-900">
                  Ler Case de Estudo <span className="sr-only">sobre GradusFlow</span> <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Case 2: Prontuário Digital */}
            <article className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center md:flex-row-reverse">
              <div className="order-1 md:order-2">
                <ProjectCarousel images={imagesProntuario} />
              </div>
              
              <div className="order-2 md:order-1 flex flex-col items-start">
                <div className="flex gap-2 mb-4" aria-label="Categorias do projeto">
                  <span className="px-3 py-1 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 text-xs font-semibold rounded-md border border-neutral-200 dark:border-neutral-700">UX Research</span>
                  <span className="px-3 py-1 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 text-xs font-semibold rounded-md border border-neutral-200 dark:border-neutral-700">Co-criação</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-neutral-800 dark:text-neutral-100">Prontuário Digital (Health Tech)</h3>
                <p className="text-neutral-600 dark:text-neutral-300 mb-6">Tradução de requisitos médicos complexos em fluxos de usabilidade claros. Foco intenso em discovery junto à área de Enfermagem para garantir uma arquitetura de informação segura e eficiente.</p>
                <Link href="/case/prontuario" className="font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 flex items-center gap-1 hover:gap-3 transition-all rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-neutral-900">
                  Ler Case de Estudo <span className="sr-only">sobre Prontuário Digital</span> <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* EXPERIÊNCIA & JORNADA - FUNDO DINÂMICO APLICADO AQUI */}
        <section id="experiencia" className="py-24 bg-white dark:bg-neutral-900 rounded-3xl px-8 md:px-16 my-12 relative overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-sm" aria-labelledby="jornada-heading">
          {/* Efeito de desfoque decorativo ajustado para não pesar no tema claro */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/10 dark:bg-emerald-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" aria-hidden="true"></div>
          
          <h2 id="jornada-heading" className="text-3xl font-bold mb-12 relative z-10 text-neutral-800 dark:text-neutral-100">Minha Jornada Profissional</h2>
          
          <ul className="flex flex-col gap-10 relative z-10 border-l border-neutral-200 dark:border-neutral-700 pl-6 md:pl-10">
            <li className="relative">
              <div className="absolute -left-[29px] md:-left-[45px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white dark:border-neutral-900" aria-hidden="true"></div>
              <h4 className="text-emerald-600 dark:text-emerald-400 font-semibold mb-1">2024 - Atual</h4>
              <h3 className="text-xl font-bold mb-2 text-neutral-800 dark:text-neutral-100">Analista de Desenvolvimento Jr. (Front-end) & UX Designer</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Atuação estratégica na Moura em projeto de servitização de energia. Responsável pelo ciclo completo das interfaces: desde o levantamento de requisitos e prototipagem avançada (UX/UI) até a implementação final atuando no desenvolvimento Front-end. Esse perfil híbrido garante a fidelidade do design no código e estabelece uma ponte real entre negócio e tecnologia.
              </p>
            </li>
            
            <li className="relative">
              <div className="absolute -left-[29px] md:-left-[45px] top-1 w-4 h-4 rounded-full bg-neutral-300 dark:bg-neutral-600 border-4 border-white dark:border-neutral-900" aria-hidden="true"></div>
              <h4 className="text-neutral-500 dark:text-neutral-400 font-semibold mb-1">2023 - 2024</h4>
              <h3 className="text-xl font-bold mb-2 text-neutral-800 dark:text-neutral-100">UX/UI Designer & Scrum Master | Moura Tech</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Atuação no Moura Tech, o hub de tecnologia e inovação do Grupo Moura. 
                Fui a designer exclusiva dos projetos <em>Portal ICM</em> e <em>NormaProphet</em>. Minha rotina envolvia traduzir fluxos e lógicas complexas de Machine Learning (focadas em normalização de dados) em interfaces intuitivas e acessíveis. Paralelamente, atuei como Scrum Master, facilitando ritos ágeis para garantir o alinhamento contínuo entre as áreas de negócios e a equipe de desenvolvimento.
              </p>
            </li>
            
            <li className="relative">
              <div className="absolute -left-[29px] md:-left-[45px] top-1 w-4 h-4 rounded-full bg-neutral-300 dark:bg-neutral-600 border-4 border-white dark:border-neutral-900" aria-hidden="true"></div>
              <h4 className="text-neutral-500 dark:text-neutral-400 font-semibold mb-1">2022 - 2025</h4>
              <h3 className="text-xl font-bold mb-2 text-neutral-800 dark:text-neutral-100">Bacharelado em Engenharia de Software</h3>
              <p className="text-neutral-600 dark:text-neutral-400">Onde desenvolvi a base analítica, o entendimento de sistemas complexos e a noção de viabilidade técnica que guiam minhas decisões de design hoje.</p>
            </li>
          </ul>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-neutral-50 dark:bg-[#121212] py-12 border-t border-neutral-200 dark:border-neutral-800 mt-24 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-2">
            <MapPin size={16} aria-hidden="true" /> Recife, PE - Brasil
          </div>
          <p>© {new Date().getFullYear()} Mariana Cavalcanti. Feito com Next.js & Tailwind.</p>
        </div>
      </footer>
    </div>
  );
}
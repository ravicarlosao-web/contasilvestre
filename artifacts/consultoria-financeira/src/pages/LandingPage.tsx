import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Check, Menu, X, Trophy, Target, Handshake, ChevronDown, ChevronUp } from 'lucide-react';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Com que tipos de clientes trabalham?",
      a: "Fazemos parcerias com indivíduos, startups e organizações estabelecidas em vários sectores — de finanças e tecnologia a sustentabilidade e saúde. A nossa abordagem adapta-se à escala e aos objectivos de cada cliente."
    },
    {
      q: "Como estruturam os vossos compromissos de consultoria?",
      a: "Cada compromisso começa com uma avaliação aprofundada das necessidades, seguida de um plano de trabalho personalizado com marcos claros, entregáveis definidos e reuniões de revisão regulares."
    },
    {
      q: "Os vossos serviços são personalizáveis?",
      a: "Sim. Todas as nossas soluções são construídas em torno dos objectivos específicos do cliente. Não seguimos abordagens genéricas — cada estratégia é concebida de raiz."
    },
    {
      q: "Quanto tempo demora um projecto típico de consultoria?",
      a: "Depende do âmbito. Os projectos de diagnóstico duram tipicamente 4–6 semanas; os de transformação estratégica podem estender-se de 3 a 12 meses, sempre com revisões periódicas."
    },
    {
      q: "Como garantem a confidencialidade das informações?",
      a: "Celebramos acordos de confidencialidade com todos os clientes e seguimos protocolos rigorosos de segurança de dados. A sua informação é tratada com o mais alto grau de discrição."
    },
    {
      q: "Trabalham com clientes internacionais?",
      a: "Sim. Servimos clientes em Portugal, Angola, Moçambique e outros mercados lusófonos, bem como empresas internacionais que operam nesses territórios."
    }
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">

      {/* ═══════════════════════════════════════
          HEADER — sticky, responsive
      ═══════════════════════════════════════ */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">

            {/* Logo */}
            <div className="flex items-center gap-2 sm:gap-3">
              <img src="/logo.png" alt="Conta Silvestre" className="h-8 w-8 sm:h-10 sm:w-10 object-contain" />
              <span className="text-base sm:text-xl font-semibold" style={{ fontFamily: 'var(--app-font-serif)' }}>
                Conta Silvestre
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              <a href="#" className="px-4 py-2 rounded-full bg-accent text-foreground font-medium text-sm">
                Lar
              </a>
              <a href="#sobre" className="px-4 py-2 rounded-full hover:bg-muted text-foreground font-medium text-sm transition-colors">
                Sobre
              </a>
              <a href="#servicos" className="px-4 py-2 rounded-full hover:bg-muted text-foreground font-medium text-sm transition-colors">
                Serviços
              </a>
              <a href="#recursos" className="px-4 py-2 rounded-full hover:bg-muted text-foreground font-medium text-sm transition-colors">
                Recursos
              </a>
              <a href="#precos" className="px-4 py-2 rounded-full hover:bg-muted text-foreground font-medium text-sm transition-colors">
                Preços
              </a>
            </nav>

            {/* CTA Button — desktop */}
            <div className="hidden md:block">
              <a
                href="#contato"
                className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity"
              >
                Contate-nos
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="md:hidden overflow-hidden border-t border-border"
              >
                <nav className="flex flex-col gap-1 py-3">
                  <a onClick={() => setMobileMenuOpen(false)} href="#" className="px-4 py-2.5 rounded-xl bg-accent text-foreground font-medium text-sm">
                    Lar
                  </a>
                  <a onClick={() => setMobileMenuOpen(false)} href="#sobre" className="px-4 py-2.5 rounded-xl hover:bg-muted text-foreground font-medium text-sm transition-colors">
                    Sobre
                  </a>
                  <a onClick={() => setMobileMenuOpen(false)} href="#servicos" className="px-4 py-2.5 rounded-xl hover:bg-muted text-foreground font-medium text-sm transition-colors">
                    Serviços
                  </a>
                  <a onClick={() => setMobileMenuOpen(false)} href="#recursos" className="px-4 py-2.5 rounded-xl hover:bg-muted text-foreground font-medium text-sm transition-colors">
                    Recursos
                  </a>
                  <a onClick={() => setMobileMenuOpen(false)} href="#precos" className="px-4 py-2.5 rounded-xl hover:bg-muted text-foreground font-medium text-sm transition-colors">
                    Preços
                  </a>
                  <a
                    onClick={() => setMobileMenuOpen(false)}
                    href="#contato"
                    className="mt-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm text-center transition-opacity hover:opacity-90"
                  >
                    Contate-nos
                  </a>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}
      <section className="py-8 md:py-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center">

            {/* Left — Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="py-8 md:py-24 order-2 md:order-1"
            >
              {/* Badge */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-5 sm:mb-8">
                <span className="px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-foreground text-background text-xs font-semibold">
                  Mais bem avaliado
                </span>
                <span className="text-xs sm:text-sm text-muted-foreground">
                  Excelência em consultoria financeira e contábil
                </span>
              </div>

              {/* Headline */}
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-4 sm:mb-6"
                style={{ fontFamily: 'var(--app-font-serif)' }}
              >
                Consultoria financeira estratégica para um crescimento duradouro
              </h1>

              {/* Subtext */}
              <p className="text-base sm:text-lg text-muted-foreground mb-7 sm:mb-10 leading-relaxed">
                Orientação especializada em planeamento financeiro, gestão de património e optimização de negócios — ao serviço de empresas e empreendedores em Angola e Portugal.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4">
                <a
                  href="#servicos"
                  className="px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-secondary text-secondary-foreground font-medium hover:opacity-90 transition-opacity text-center text-sm sm:text-base"
                >
                  Nossos Serviços
                </a>
                <a
                  href="#contato"
                  className="px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  Contate-nos
                  <ArrowUpRight size={16} className="sm:w-[18px] sm:h-[18px]" />
                </a>
              </div>
            </motion.div>

            {/* Right — Image */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-[260px] xs:h-[320px] sm:h-[420px] md:h-[600px] lg:h-[700px] order-1 md:order-2"
            >
              <img
                src="/braulia-hero.png"
                alt="Bráulia Silvestre — Conta Silvestre"
                className="w-full h-full object-cover rounded-2xl shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          TRUST BAR — marquee logos
      ═══════════════════════════════════════ */}
      <section className="py-10 sm:py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center text-xs sm:text-sm text-muted-foreground mb-8 sm:mb-12"
          >
            Confiado por empresas líderes em todo o mundo
          </motion.p>

          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <div className="flex w-max animate-marquee gap-8 sm:gap-16 items-center">
              {[
                { name: 'sonar', icon: '◆' },
                { name: 'BLOOM', icon: '●' },
                { name: 'TENQ', icon: '▲' },
                { name: 'northbyte', icon: '◢' },
                { name: 'liva', icon: '◯' },
                { name: 'krona', icon: '◆' },
                { name: 'velto', icon: '▼' },
                { name: 'SONAR', icon: '■' },
                { name: 'sonar', icon: '◆' },
                { name: 'BLOOM', icon: '●' },
                { name: 'TENQ', icon: '▲' },
                { name: 'northbyte', icon: '◢' },
                { name: 'liva', icon: '◯' },
                { name: 'krona', icon: '◆' },
                { name: 'velto', icon: '▼' },
                { name: 'SONAR', icon: '■' },
              ].map((company, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 sm:gap-2 text-foreground/50 hover:text-foreground/80 transition-colors shrink-0"
                >
                  <span className="text-base sm:text-xl">{company.icon}</span>
                  <span className="font-semibold text-xs sm:text-sm tracking-wide">{company.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SERVICES — intro heading
      ═══════════════════════════════════════ */}
      <section id="servicos" className="py-14 sm:py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="flex items-center gap-2 text-foreground/60 mb-3 sm:mb-4">
                <Plus size={18} />
                <span className="text-xs sm:text-sm font-medium">Nossos Serviços</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
                style={{ fontFamily: 'var(--app-font-serif)' }}
              >
                Consultoria abrangente para todas as necessidades financeiras
              </h2>
            </motion.div>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed md:pt-12"
            >
              Do planeamento estratégico ao crescimento sustentável, as nossas soluções personalizadas ajudam empresas e empreendedores em Angola e Portugal a alcançar clareza, segurança e sucesso a longo prazo.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SERVICES GRID — 1 → 2 → 3 cols
      ═══════════════════════════════════════ */}
      <section className="pb-14 sm:pb-20 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8"
          >
            {[
              {
                title: 'Planeamento Financeiro',
                description: 'Crie um roteiro financeiro sólido, projectado para garantir o seu futuro e impulsionar o crescimento sustentável.',
                image: '/services/planeamento-financeiro.jpg'
              },
              {
                title: 'Gestão de Património',
                description: 'Proteja, faça crescer e transfira riqueza com estratégias alinhadas aos seus objectivos e valores.',
                image: '/services/gestao-patrimonio.jpg'
              },
              {
                title: 'Consultoria de Portfólio',
                description: 'Optimize os investimentos com insights de especialistas para equilibrar o risco e maximizar os retornos.',
                image: '/services/consultoria-portfolio.jpg'
              },
              {
                title: 'Fusões e Aquisições',
                description: 'Navegue por negócios complexos com precisão, da avaliação à integração, garantindo transições perfeitas.',
                image: '/services/fusoes-aquisicoes.jpg'
              },
              {
                title: 'Garantia de Sustentabilidade',
                description: 'Fortalecer a confiança com as partes interessadas através de relatórios de sustentabilidade transparentes.',
                image: '/services/sustentabilidade.jpg'
              },
              {
                title: 'Optimização de Negócios',
                description: 'Simplifique as operações e desbloqueie a eficiência para aumentar a lucratividade e o desempenho.',
                image: '/services/optimizacao-negocios.jpg'
              }
            ].map((service, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 sm:p-5 md:p-6">
                  <h3
                    className="text-lg sm:text-xl font-bold mb-2 sm:mb-3"
                    style={{ fontFamily: 'var(--app-font-serif)' }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-foreground text-background text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Mais detalhes
                    <ArrowUpRight size={14} className="sm:w-4 sm:h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          ABOUT — founder portrait + credentials
      ═══════════════════════════════════════ */}
      <section id="sobre" className="py-14 sm:py-20 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Left — Founder Photo */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="relative max-w-sm mx-auto lg:max-w-none w-full"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
                <img
                  src="/braulia-perfil.png"
                  alt="Bráulia Silvestre — Fundadora da Conta Silvestre"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-4 sm:p-6">
                  <p
                    className="text-white font-semibold text-base sm:text-lg"
                    style={{ fontFamily: 'var(--app-font-serif)' }}
                  >
                    Bráulia Silvestre
                  </p>
                  <p className="text-white/80 text-xs sm:text-sm">Fundadora & Directora</p>
                </div>
              </div>
            </motion.div>

            {/* Right — Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.2 }}
              className="space-y-4 sm:space-y-6"
            >
              <div className="flex items-center gap-2 text-foreground/60">
                <Plus size={18} />
                <span className="text-xs sm:text-sm font-medium">Sobre</span>
              </div>

              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
                style={{ fontFamily: 'var(--app-font-serif)' }}
              >
                Quem é a Conta Silvestre?
              </h2>

              <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                Eu sou Bráulia Silvestre e sou a fundadora da Conta Silvestre. Estou aqui para transformar os números do seu negócio em oportunidades de sucesso.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                Sou especialista em Contabilidade, Auditoria, Fiscalidade e Finanças Empresariais, com foco na gestão estratégica e otimização financeira para empresas e empreendedores.
              </p>

              {/* Credentials */}
              <div className="space-y-3 sm:space-y-4 pt-1 sm:pt-2">
                {[
                  {
                    title: 'Formação em Economia',
                    description: 'Economista especializada em Contabilidade e Auditoria'
                  },
                  {
                    title: 'Pós-Graduação — ISEG',
                    description: 'Pós-Graduada em Auditoria, Risco e Cibersegurança na Lisbon School of Economics and Management'
                  },
                  {
                    title: 'Mestrado — ENEB',
                    description: 'Mestranda em Comércio Internacional na Escuela de Negocios Europea de Barcelona'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-foreground flex items-center justify-center mt-0.5">
                      <Check size={12} className="sm:w-3.5 sm:h-3.5 text-background" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm sm:text-base mb-0.5">{item.title}</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-foreground text-background font-medium text-sm sm:text-base hover:opacity-90 transition-opacity mt-2"
              >
                Mais sobre a Bráulia
                <ArrowUpRight size={16} className="sm:w-[18px] sm:h-[18px]" />
              </a>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          IMPACT STATS — dark navy section
      ═══════════════════════════════════════ */}
      <section className="py-14 sm:py-20 md:py-24" style={{ backgroundColor: 'hsl(var(--dark-section-bg))' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Top row: heading + stats */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-12 sm:mb-16">

            {/* Heading */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="flex items-center gap-2 mb-3 sm:mb-4" style={{ color: 'hsl(var(--dark-section-muted))' }}>
                <Plus size={18} />
                <span className="text-xs sm:text-sm font-medium">Nosso Impacto</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
                style={{ fontFamily: 'var(--app-font-serif)', color: 'hsl(var(--dark-section-text))' }}
              >
                Nosso impacto nos negócios
              </h2>
            </motion.div>

            {/* Stats — stack to 1 col on mobile, 3 on sm+ */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0"
            >
              {[
                {
                  value: 'Angola & Portugal',
                  label: 'Mercados de Actuação',
                  description: 'Presença nos dois principais mercados lusófonos, com conhecimento profundo das realidades locais.'
                },
                {
                  value: '60+',
                  label: 'Clientes Apoiados',
                  description: 'PMEs, startups e empreendedores acompanhados com rigor técnico e estratégia personalizada.'
                },
                {
                  value: '25%',
                  label: 'Ganho Médio de Eficiência',
                  description: 'Operações optimizadas e resultados financeiros mensuráveis para cada cliente.'
                }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  className={[
                    // min-w-0 is critical: allows grid cells to shrink below content size
                    'min-w-0',
                    // Symmetric horizontal padding, removed on outer edges
                    idx === 0 ? 'sm:pr-8 md:pr-10' : '',
                    idx === 1 ? 'sm:px-8 md:px-10' : '',
                    idx === 2 ? 'sm:pl-8 md:pl-10' : '',
                    // On mobile: bottom border (except last); on sm+: right border on first two
                    idx < 2
                      ? 'border-b sm:border-b-0 sm:border-r border-white/20 pb-6 sm:pb-0'
                      : ''
                  ].join(' ')}
                >
                  <div
                    className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2 break-words"
                    style={{ color: 'hsl(var(--accent))' }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base"
                    style={{ color: 'hsl(var(--dark-section-text))' }}
                  >
                    {stat.label}
                  </div>
                  <p
                    className="text-xs sm:text-sm leading-relaxed"
                    style={{ color: 'hsl(var(--dark-section-muted))' }}
                  >
                    {stat.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Bar Chart */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mt-10 sm:mt-16"
          >
            <p
              className="text-center text-xs sm:text-sm font-medium mb-6 sm:mb-8"
              style={{ color: 'hsl(var(--dark-section-muted))' }}
            >
              Crescimento de clientes activos — Angola &amp; Portugal (2025)
            </p>
            <div className="flex items-end justify-center gap-4 sm:gap-8 md:gap-12 h-40 sm:h-52 md:h-64">
              {[
                { month: '1.º Trim.', value: 35 },
                { month: '2.º Trim.', value: 52 },
                { month: '3.º Trim.', value: 68 },
                { month: '4.º Trim.', value: 85 }
              ].map((bar, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2 sm:gap-3 flex-1 max-w-[60px] sm:max-w-[80px] md:max-w-none">
                  <div
                    className="text-xs sm:text-sm font-semibold"
                    style={{ color: bar.value === 85 ? 'hsl(var(--accent))' : 'hsl(var(--dark-section-text))' }}
                  >
                    {bar.value}%
                  </div>
                  <div
                    className="w-full rounded-t-lg transition-all duration-1000"
                    style={{
                      height: `${bar.value * 1.4}px`,
                      backgroundColor: bar.value === 85 ? 'hsl(var(--accent))' : 'rgba(255,255,255,0.4)'
                    }}
                  ></div>
                  <div className="text-[10px] sm:text-xs text-center" style={{ color: 'hsl(var(--dark-section-muted))' }}>
                    {bar.month}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          NOSSA EQUIPA — photo + bio
      ═══════════════════════════════════════ */}
      <section className="py-14 sm:py-20 md:py-24 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

            {/* Left — Photo */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="relative max-w-xs mx-auto md:max-w-none w-full"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden group shadow-2xl">
                <img
                  src="/braulia-trabalho.png"
                  alt="Bráulia Silvestre"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                  <div className="bg-white rounded-xl p-3 sm:p-4 shadow-lg">
                    <div className="font-bold text-foreground text-sm sm:text-base">Bráulia Silvestre</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Fundadora &amp; Economista</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right — Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2 text-foreground/60 mb-3 sm:mb-4">
                <Plus size={18} />
                <span className="text-xs sm:text-sm font-medium">Fundadora</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 sm:mb-6"
                style={{ fontFamily: 'var(--app-font-serif)' }}
              >
                Uma consultora, um compromisso
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-7 sm:mb-10 leading-relaxed">
                Bráulia Silvestre combina rigor técnico com uma abordagem próxima e estratégica, ajudando cada cliente a transformar números em decisões financeiras mais inteligentes.
              </p>
              <div className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4">
                <a
                  href="#sobre"
                  className="px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-secondary text-secondary-foreground font-medium hover:opacity-90 transition-opacity text-center text-sm sm:text-base"
                >
                  Conheça a Bráulia
                </a>
                <a
                  href="#contacto"
                  className="px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  Contacte-nos
                  <ArrowUpRight size={16} className="sm:w-[18px] sm:h-[18px]" />
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          BENTO GRID — "Porque nos escolhem"
      ═══════════════════════════════════════ */}
      <section className="py-14 sm:py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 md:grid-rows-2 gap-4 sm:gap-6"
          >

            {/* Card 1 — dark navy, spans 2 rows (desktop only) */}
            <motion.div
              variants={fadeUp}
              className="md:col-span-1 md:row-span-2 rounded-3xl p-6 sm:p-8 md:p-10 flex flex-col items-start justify-between min-h-[320px] md:min-h-0"
              style={{ backgroundColor: '#0E2A4A' }}
            >
              <div>
                <div className="inline-flex items-center gap-2 bg-white text-foreground px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-6 sm:mb-10 md:mb-12">
                  <Plus size={14} />
                  <span>Nossos Valores</span>
                </div>
                <h3
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6"
                  style={{ fontFamily: 'var(--app-font-serif)' }}
                >
                  Porque é que os clientes nos escolhem
                </h3>
                <p className="text-white/70 text-sm sm:text-lg leading-relaxed mb-6 sm:mb-10 md:mb-12">
                  Vamos além da consultoria tradicional, ao combinar experiência financeira com visão estratégica.
                </p>
              </div>
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-white text-foreground px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-full font-medium text-xs sm:text-sm hover:bg-white/90 transition-colors w-max"
              >
                Agendar uma consulta
                <ArrowUpRight size={16} />
              </a>
            </motion.div>

            {/* Card 2 — beige */}
            <motion.div
              variants={fadeUp}
              className="md:col-start-2 md:row-start-1 rounded-3xl p-6 sm:p-8"
              style={{ backgroundColor: '#E4C9A0' }}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center mb-4 sm:mb-6">
                <Target size={20} className="sm:w-6 sm:h-6 text-foreground" />
              </div>
              <h4
                className="text-xl sm:text-2xl font-bold mb-2 sm:mb-4"
                style={{ fontFamily: 'var(--app-font-serif)' }}
              >
                Estratégias personalizadas
              </h4>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                Cada cliente recebe soluções financeiras e de negócios personalizadas, alinhadas com os seus objectivos específicos.
              </p>
            </motion.div>

            {/* Card 3 — caramel with mini bar chart */}
            <motion.div
              variants={fadeUp}
              className="md:col-start-3 md:row-start-1 rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
              style={{ backgroundColor: '#C9925A' }}
            >
              <div>
                <h4
                  className="text-xl sm:text-2xl font-bold mb-2 sm:mb-4 text-white"
                  style={{ fontFamily: 'var(--app-font-serif)' }}
                >
                  Crescimento sustentável
                </h4>
                <p className="text-white/80 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                  Concentramo-nos não apenas em resultados imediatos, mas também no valor e na resiliência a longo prazo.
                </p>
              </div>
              <div className="flex items-end gap-2 sm:gap-3 h-16 sm:h-24 mt-auto">
                {[
                  { label: '2022', pct: 55, opacity: '30', fontBold: false },
                  { label: '2023', pct: 72, opacity: '60', fontBold: false },
                  { label: '2024', pct: 87, opacity: '100', fontBold: true },
                ].map((b, i) => (
                  <div key={i} className="flex flex-col items-center gap-1 sm:gap-2 flex-1">
                    <span className={`text-[10px] sm:text-xs ${b.fontBold ? 'font-bold text-white' : 'font-semibold text-white/70'}`}>
                      {b.pct}%
                    </span>
                    <div
                      className="w-full rounded-t-md"
                      style={{
                        height: `${b.pct}%`,
                        backgroundColor: b.fontBold ? 'rgba(255,255,255,1)' : `rgba(255,255,255,0.${b.opacity})`
                      }}
                    />
                    <span className={`text-[9px] sm:text-[10px] ${b.fontBold ? 'text-white/70' : 'text-white/50'}`}>{b.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Card 4 — image */}
            <motion.div
              variants={fadeUp}
              className="md:col-start-2 md:row-start-2 rounded-3xl overflow-hidden min-h-[200px] sm:min-h-[260px] md:min-h-0"
            >
              <img
                src="/braulia-trabalho.png"
                alt="Bráulia Silvestre"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Cards 5 & 6 — stacked sub-grid */}
            <motion.div
              variants={staggerContainer}
              className="md:col-start-3 md:row-start-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 md:grid-rows-2 gap-4 sm:gap-6"
            >
              <motion.div
                variants={fadeUp}
                className="rounded-3xl p-5 sm:p-6 flex flex-col justify-center"
                style={{ backgroundColor: '#FFFFFF', border: '1px solid #E4C9A0' }}
              >
                <div className="flex items-center gap-3 mb-2 sm:mb-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-muted flex-shrink-0 flex items-center justify-center">
                    <Trophy size={16} className="sm:w-[18px] sm:h-[18px] text-foreground" />
                  </div>
                  <h4
                    className="text-base sm:text-xl font-bold"
                    style={{ fontFamily: 'var(--app-font-serif)' }}
                  >
                    Experiência comprovada
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                  Décadas de experiência em finanças e contabilidade garantem soluções precisas, fiáveis e eficazes.
                </p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="rounded-3xl p-5 sm:p-6 flex flex-col justify-center"
                style={{ backgroundColor: '#E4C9A0' }}
              >
                <div className="flex items-center gap-3 mb-2 sm:mb-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white flex-shrink-0 flex items-center justify-center">
                    <Handshake size={16} className="sm:w-[18px] sm:h-[18px] text-foreground" />
                  </div>
                  <h4
                    className="text-base sm:text-xl font-bold"
                    style={{ fontFamily: 'var(--app-font-serif)' }}
                  >
                    Parceria de confiança
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                  A nossa abordagem baseia-se na transparência, integridade e colaboração duradoura.
                </p>
              </motion.div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          DEPOIMENTOS — masonry testimonials
      ═══════════════════════════════════════ */}
      <section className="py-14 sm:py-20 md:py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-10 sm:mb-16 items-end">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="flex items-center gap-2 text-foreground/60 mb-3 sm:mb-4">
                <Plus size={18} />
                <span className="text-xs sm:text-sm font-medium">Depoimentos</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
                style={{ fontFamily: 'var(--app-font-serif)' }}
              >
                O que os nossos clientes dizem
              </h2>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.2 }}
            >
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-lg">
                Temos orgulho em firmar parcerias com empresas e indivíduos que confiam em nós para orientar a sua jornada financeira.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 space-y-4 sm:space-y-6"
          >
            {/* Card 1 — dark featured */}
            <motion.div
              variants={fadeUp}
              className="break-inside-avoid bg-foreground text-background rounded-2xl p-5 sm:p-8 shadow-sm"
            >
              <div className="mb-4 sm:mb-6">
                <div className="font-bold text-base sm:text-lg">David Collins</div>
                <div className="text-xs sm:text-sm text-background/70">Fundador, GreenCore Industries</div>
              </div>
              <p className="text-background/90 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 font-medium">
                "A equipa orientou-nos perfeitamente numa aquisição complexa. A sua precisão e profissionalismo tornaram o processo muito mais tranquilo do que alguma vez imaginamos."
              </p>
              <div className="flex items-center justify-between border-t border-background/20 pt-4 sm:pt-6">
                <div>
                  <div className="text-xl sm:text-2xl font-bold" style={{ color: 'hsl(var(--accent))' }}>$250M+</div>
                  <div className="text-xs sm:text-sm text-background/70">Aquisição</div>
                </div>
                <div className="w-px h-8 sm:h-10 bg-background/20"></div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold" style={{ color: 'hsl(var(--accent))' }}>100%</div>
                  <div className="text-xs sm:text-sm text-background/70">Taxa de sucesso</div>
                </div>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              variants={fadeUp}
              className="break-inside-avoid bg-card rounded-2xl p-5 sm:p-8 shadow-sm border border-border"
            >
              <div className="text-[#C9925A] mb-4 sm:mb-6 text-lg sm:text-xl tracking-widest">★★★★★</div>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-5 sm:mb-8">
                "A vossa experiência em planeamento financeiro deu-nos clareza e confiança na tomada de decisões empresariais importantes. Vimos melhorias notáveis tanto no crescimento como na estabilidade."
              </p>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-muted flex items-center justify-center text-foreground font-bold text-sm flex-shrink-0">
                  LM
                </div>
                <div>
                  <div className="font-bold text-foreground text-sm sm:text-base">Laura Mitchell</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">CEO, Horizon Tech</div>
                </div>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              variants={fadeUp}
              className="break-inside-avoid bg-card rounded-2xl p-5 sm:p-8 shadow-sm border border-border"
            >
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-muted flex items-center justify-center text-foreground font-bold text-sm flex-shrink-0">
                  AS
                </div>
                <div>
                  <div className="font-bold text-foreground text-sm sm:text-base">Anita Sharma</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">CFO, Grupo EcoBuild</div>
                </div>
              </div>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                "Com a vossa consultoria em garantia de sustentabilidade, conseguimos fortalecer a confiança das partes interessadas e, ao mesmo tempo, manter-nos à frente dos requisitos regulatórios."
              </p>
            </motion.div>

            {/* Card 4 */}
            <motion.div
              variants={fadeUp}
              className="break-inside-avoid bg-card rounded-2xl p-5 sm:p-8 shadow-sm border border-border"
            >
              <div className="text-[#C9925A] mb-4 sm:mb-6 text-lg sm:text-xl tracking-widest">★★★★★</div>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-5 sm:mb-8">
                "Os vossos insights de planeamento financeiro transformaram completamente a abordagem da nossa empresa em relação ao orçamento e à previsão. A clareza e a confiança que adquirimos foram inestimáveis."
              </p>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-muted flex items-center justify-center text-foreground font-bold text-sm flex-shrink-0">
                  ER
                </div>
                <div>
                  <div className="font-bold text-foreground text-sm sm:text-base">Ethan Reynolds</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">CFO, Grupo NovaEdge</div>
                </div>
              </div>
            </motion.div>

            {/* Card 5 */}
            <motion.div
              variants={fadeUp}
              className="break-inside-avoid bg-card rounded-2xl p-5 sm:p-8 shadow-sm border border-border"
            >
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-muted flex items-center justify-center text-foreground font-bold text-sm flex-shrink-0">
                  CN
                </div>
                <div>
                  <div className="font-bold text-foreground text-sm sm:text-base">Clara Nguyen</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Diretor Geral, Veritas Holdings</div>
                </div>
              </div>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                "Trabalhar com a equipa durante a reestruturação do nosso negócio foi transformador. A orientação estratégica ajudou-nos a recuperar a estabilidade e a identificar novas oportunidades de crescimento."
              </p>
            </motion.div>

            {/* Card 6 — image CTA */}
            <motion.div
              variants={fadeUp}
              className="break-inside-avoid relative rounded-2xl overflow-hidden shadow-sm aspect-[4/3] sm:aspect-[4/5]"
            >
              <img
                src="/braulia-hero.png"
                alt="Bráulia Silvestre"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute bottom-3 right-3 left-3 sm:bottom-4 sm:right-4 sm:left-4 bg-white rounded-xl p-4 sm:p-6">
                <h4
                  className="text-sm sm:text-lg font-bold mb-3 sm:mb-4 leading-tight text-foreground"
                  style={{ fontFamily: 'var(--app-font-serif)' }}
                >
                  Pronto para alcançar resultados como estes?
                </h4>
                <a
                  href="#contato"
                  className="inline-flex items-center gap-2 bg-foreground text-background px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium hover:bg-foreground/90 transition-colors w-max"
                >
                  Contacte-nos hoje
                  <ArrowUpRight size={14} className="sm:w-4 sm:h-4" />
                </a>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FAQ
      ═══════════════════════════════════════ */}
      <section className="py-14 sm:py-20 md:py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-10 sm:mb-16"
          >
            <div className="flex items-center justify-center gap-2 text-foreground/60 mb-3 sm:mb-4">
              <Plus size={18} />
              <span className="text-xs sm:text-sm font-medium">Perguntas frequentes</span>
            </div>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 sm:mb-6"
              style={{ fontFamily: 'var(--app-font-serif)' }}
            >
              Perguntas frequentes
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Compilámos respostas para algumas das perguntas mais comuns sobre os nossos serviços de consultoria, processos e parcerias.
            </p>
          </motion.div>

          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className={`border border-border rounded-2xl overflow-hidden transition-colors duration-300 ${isOpen ? 'bg-card shadow-sm' : 'bg-transparent'}`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 focus:outline-none"
                  >
                    <span className="font-semibold text-foreground text-sm sm:text-lg leading-snug">{faq.q}</span>
                    <div
                      className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors ${
                        isOpen ? 'bg-foreground text-background' : 'bg-muted text-foreground'
                      }`}
                    >
                      {isOpen
                        ? <ChevronUp size={15} className="sm:w-[18px] sm:h-[18px]" />
                        : <ChevronDown size={15} className="sm:w-[18px] sm:h-[18px]" />
                      }
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-0 text-sm sm:text-base text-muted-foreground leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          BLOG / RECURSOS — 1 → 2 → 3 cols
      ═══════════════════════════════════════ */}
      <section id="recursos" className="py-14 sm:py-20 md:py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-2 text-foreground/60 mb-3 sm:mb-4">
                <Plus size={18} />
                <span className="text-xs sm:text-sm font-medium">Blog</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
                style={{ fontFamily: 'var(--app-font-serif)' }}
              >
                Insights que moldam decisões financeiras mais inteligentes
              </h2>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.2 }}
              className="flex-shrink-0"
            >
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-foreground text-background px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium hover:bg-foreground/90 transition-colors whitespace-nowrap"
              >
                Explorar todos os artigos
                <ArrowUpRight size={16} className="sm:w-[18px] sm:h-[18px]" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-7 md:gap-8"
          >
            {[
              {
                category: "Sustentabilidade",
                date: "30 de setembro de 2025 · Kerep Dipaido",
                title: "O futuro do investimento ético e do impacto no mercado",
                summary: "A explorar como as estratégias baseadas em valores moldam portfólios modernos e criam impacto real.",
                image: "https://images.unsplash.com/photo-1499728603263-13726abce5fd?w=600&q=80"
              },
              {
                category: "Negócios",
                date: "27 de setembro de 2025 · Kerep Dipaido",
                title: "Aproveitar a tecnologia para simplificar os sistemas financeiros",
                summary: "Soluções digitais que simplificam os relatórios e elevam o desempenho organizacional.",
                image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80"
              },
              {
                category: "Financeiro",
                date: "15 de setembro de 2025 · Kerep Dipaido",
                title: "Como construir liquidez sem sacrificar o crescimento",
                summary: "Estruturas financeiras inteligentes para manter a agilidade empresarial em qualquer conjuntura.",
                image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80"
              }
            ].map((article, idx) => (
              <motion.div key={idx} variants={fadeUp} className="group cursor-pointer">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 sm:mb-6">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-foreground text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">{article.date}</div>
                  <h3
                    className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 leading-snug group-hover:text-foreground/80 transition-colors"
                    style={{ fontFamily: 'var(--app-font-serif)' }}
                  >
                    {article.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {article.summary}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CTA FINAL — beige section
      ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 md:py-32" style={{ backgroundColor: '#E4C9A0' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 bg-white text-foreground px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-6 sm:mb-8">
              <Plus size={14} />
              <span>Entre em contacto</span>
            </div>

            <h2
              className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5 sm:mb-8 text-foreground"
              style={{ fontFamily: 'var(--app-font-serif)' }}
            >
              Seja parceiro de especialistas que entendem a sua visão financeira
            </h2>

            <p className="text-base sm:text-lg md:text-xl text-foreground/70 leading-relaxed mb-8 sm:mb-12 max-w-2xl">
              Vamos discutir como as nossas soluções de consultoria podem ajudar a planear de forma mais inteligente, crescer mais forte e alcançar um sucesso duradouro.
            </p>

            <div className="flex flex-col xs:flex-row flex-wrap justify-center gap-3 sm:gap-4 w-full max-w-sm xs:max-w-none">
              <a
                href="#servicos"
                className="px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-white text-foreground font-medium border border-border hover:bg-white/80 transition-colors text-sm sm:text-base text-center"
              >
                Os nossos serviços
              </a>
              <a
                href="#contato"
                className="px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 transition-colors inline-flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                Contacte-nos
                <ArrowUpRight size={16} className="sm:w-[18px] sm:h-[18px]" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FOOTER — 2 cols mobile, 4 cols desktop
      ═══════════════════════════════════════ */}
      <footer className="py-12 sm:py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-10 sm:mb-12">

            {/* Brand — full width on mobile */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <img src="/logo.png" alt="Conta Silvestre" className="h-8 w-8 sm:h-10 sm:w-10 object-contain" />
                <span
                  className="text-base sm:text-xl font-semibold"
                  style={{ fontFamily: 'var(--app-font-serif)' }}
                >
                  Conta Silvestre
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-[220px]">
                Consultoria financeira de confiança para o seu futuro.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Serviços</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Planeamento Financeiro</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Gestão de Património</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Consultoria de Portfólio</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Empresa</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Carreira</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contacto</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Legal</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Termos</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 sm:pt-8 border-t border-border text-center text-xs sm:text-sm text-muted-foreground">
            © 2025 Conta Silvestre. Todos os direitos reservados.
          </div>
        </div>
      </footer>

    </div>
  );
}

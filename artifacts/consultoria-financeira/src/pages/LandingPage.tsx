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
      {/* HEADER - STICKY */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-foreground transform rotate-45 rounded-sm"></div>
                <div className="absolute inset-0 bg-foreground transform rotate-45 translate-x-1 translate-y-1 rounded-sm opacity-60"></div>
              </div>
              <span className="text-xl font-semibold" style={{ fontFamily: 'var(--app-font-serif)' }}>
                FinConsult
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              <a href="#" className="px-5 py-2 rounded-full bg-accent text-foreground font-medium text-sm">
                Lar
              </a>
              <a href="#sobre" className="px-5 py-2 rounded-full hover:bg-muted text-foreground font-medium text-sm transition-colors">
                Sobre
              </a>
              <a href="#servicos" className="px-5 py-2 rounded-full hover:bg-muted text-foreground font-medium text-sm transition-colors">
                Serviços
              </a>
              <a href="#recursos" className="px-5 py-2 rounded-full hover:bg-muted text-foreground font-medium text-sm transition-colors">
                Recursos
              </a>
              <a href="#precos" className="px-5 py-2 rounded-full hover:bg-muted text-foreground font-medium text-sm transition-colors">
                Preços
              </a>
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <a
                href="#contato"
                className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity"
              >
                Contate-nos
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              <nav className="flex flex-col gap-2">
                <a href="#" className="px-5 py-2 rounded-full bg-accent text-foreground font-medium text-sm">
                  Lar
                </a>
                <a href="#sobre" className="px-5 py-2 rounded-full hover:bg-muted text-foreground font-medium text-sm">
                  Sobre
                </a>
                <a href="#servicos" className="px-5 py-2 rounded-full hover:bg-muted text-foreground font-medium text-sm">
                  Serviços
                </a>
                <a href="#recursos" className="px-5 py-2 rounded-full hover:bg-muted text-foreground font-medium text-sm">
                  Recursos
                </a>
                <a href="#precos" className="px-5 py-2 rounded-full hover:bg-muted text-foreground font-medium text-sm">
                  Preços
                </a>
                <a
                  href="#contato"
                  className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground font-medium text-sm text-center mt-2"
                >
                  Contate-nos
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="py-12 md:py-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Column - Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="py-12 md:py-24"
            >
              {/* Badge */}
              <div className="flex items-center gap-3 mb-8">
                <span className="px-4 py-1.5 rounded-full bg-foreground text-background text-xs font-semibold">
                  Mais bem avaliado
                </span>
                <span className="text-sm text-muted-foreground">
                  Excelência em consultoria financeira e contábil
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6" style={{ fontFamily: 'var(--app-font-serif)' }}>
                Consultoria financeira estratégica para um crescimento duradouro
              </h1>

              {/* Subtext */}
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Orientação especializada em planeamento financeiro, gestão de património e optimização de negócios.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="#servicos"
                  className="px-8 py-4 rounded-full bg-secondary text-secondary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  Nossos Serviços
                </a>
                <a
                  href="#contato"
                  className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity inline-flex items-center gap-2"
                >
                  Contate-nos
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </motion.div>

            {/* Right Column - Image */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-[500px] md:h-[700px]"
            >
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                alt="Consultor profissional"
                className="w-full h-full object-cover rounded-2xl shadow-xl"
              />
              {/* Carousel Dots */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                <div className="w-2 h-2 rounded-full bg-white"></div>
                <div className="w-2 h-2 rounded-full bg-white/40"></div>
                <div className="w-2 h-2 rounded-full bg-white/40"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST BAR - LOGOS */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center text-sm text-muted-foreground mb-12"
          >
            Confiado por empresas líderes em todo o mundo
          </motion.p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center"
          >
            {[
              { name: 'sonar', icon: '◆' },
              { name: 'BLOOM', icon: '●' },
              { name: 'TENQ', icon: '▲' },
              { name: 'northbyte', icon: '◢' },
              { name: 'liva', icon: '◯' },
              { name: 'krona', icon: '◆' },
              { name: 'velto', icon: '▼' },
              { name: 'SONAR', icon: '■' }
            ].map((company, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="flex items-center justify-center gap-2 text-foreground/60"
              >
                <span className="text-xl">{company.icon}</span>
                <span className="font-semibold text-sm">{company.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SERVICES INTRO */}
      <section id="servicos" className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="flex items-center gap-2 text-foreground/60 mb-4">
                <Plus size={20} />
                <span className="text-sm font-medium">Nossos Serviços</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight" style={{ fontFamily: 'var(--app-font-serif)' }}>
                Consultoria abrangente para todas as necessidades financeiras
              </h2>
            </motion.div>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.2 }}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              Do planeamento estratégico ao crescimento sustentável, as nossas soluções personalizadas ajudam empresas e indivíduos a alcançar clareza, segurança e sucesso a longo prazo.
            </motion.p>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                title: 'Planeamento Financeiro',
                description: 'Crie um roteiro financeiro sólido, projectado para garantir o seu futuro e impulsionar o crescimento sustentável.',
                image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80'
              },
              {
                title: 'Gestão de Património',
                description: 'Proteja, faça crescer e transfira riqueza com estratégias alinhadas aos seus objectivos e valores.',
                image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80'
              },
              {
                title: 'Consultoria de Portfólio',
                description: 'Optimize os investimentos com insights de especialistas para equilibrar o risco e maximizar os retornos.',
                image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&q=80'
              },
              {
                title: 'Fusões e Aquisições',
                description: 'Navegue por negócios complexos com precisão, da avaliação à integração, garantindo transições perfeitas.',
                image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80'
              },
              {
                title: 'Garantia de Sustentabilidade',
                description: 'Fortalecer a confiança com as partes interessadas através de relatórios de sustentabilidade transparentes.',
                image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80'
              },
              {
                title: 'Optimização de Negócios',
                description: 'Simplifique as operações e desbloqueie a eficiência para aumentar a lucratividade e o desempenho.',
                image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80'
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
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'var(--app-font-serif)' }}>
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Mais detalhes
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ABOUT US */}
      <section id="sobre" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Headline Block */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-16"
          >
            <div className="flex items-center gap-2 text-foreground/60 mb-4">
              <Plus size={20} />
              <span className="text-sm font-medium">Sobre nós</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight max-w-4xl" style={{ fontFamily: 'var(--app-font-serif)' }}>
              Somos mais do que consultores — somos parceiros de confiança, comprometidos em ajudar empresas e indivíduos a lidar com a complexidade financeira com clareza e confiança.
            </h2>
          </motion.div>

          {/* Three Column Block */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Image */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="hidden lg:block"
            >
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80"
                alt="Profissional em trabalho"
                className="w-full h-full object-cover rounded-2xl shadow-lg"
              />
            </motion.div>

            {/* Center Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1 space-y-6"
            >
              <p className="text-muted-foreground leading-relaxed">
                Com décadas de experiência combinada, a nossa equipa traz conhecimento profundo de diversos sectores, permitindo-nos oferecer estratégias personalizadas que se alinham com os seus objectivos únicos.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Construímos relações duradouras baseadas em confiança, transparência e resultados comprovados. Cada cliente recebe atenção dedicada e orientação especializada.
              </p>

              {/* Checklist */}
              <div className="space-y-4 pt-4">
                {[
                  {
                    title: 'Experiência',
                    description: 'Profundo conhecimento da indústria com resultados comprovados'
                  },
                  {
                    title: 'Integridade',
                    description: 'Orientação transparente e ética em cada etapa'
                  },
                  {
                    title: 'Parceria',
                    description: 'Uma abordagem que coloca o cliente em primeiro lugar, baseada na confiança e na colaboração'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-foreground flex items-center justify-center mt-0.5">
                      <Check size={14} className="text-background" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium hover:opacity-90 transition-opacity mt-6"
              >
                Mais sobre a nossa história
                <ArrowUpRight size={18} />
              </a>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.4 }}
              className="hidden lg:block"
            >
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"
                alt="Profissional em reunião"
                className="w-full h-full object-cover rounded-2xl shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* IMPACT STATS - DARK SECTION */}
      <section className="py-24" style={{ backgroundColor: 'hsl(var(--dark-section-bg))' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 mb-16">
            {/* Left Block */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="flex items-center gap-2 mb-4" style={{ color: 'hsl(var(--dark-section-muted))' }}>
                <Plus size={20} />
                <span className="text-sm font-medium">Nosso Impacto</span>
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold leading-tight"
                style={{ fontFamily: 'var(--app-font-serif)', color: 'hsl(var(--dark-section-text))' }}
              >
                Nosso impacto nos negócios
              </h2>
            </motion.div>

            {/* Right Block - Stats */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-3 gap-8"
            >
              {[
                {
                  value: '$1B+',
                  label: 'Activos Geridos',
                  description: 'Orientar clientes com estratégias confiáveis de gestão de património e portfólio.'
                },
                {
                  value: '300+',
                  label: 'Transacções Bem-sucedidas',
                  description: 'Impulsionando fusões, aquisições e transformações corporativas com precisão.'
                },
                {
                  value: '25%',
                  label: 'Ganho Médio de Eficiência',
                  description: 'Ajudando as empresas a optimizar as operações e maximizar a lucratividade.'
                }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  className={idx < 2 ? 'border-r border-white/20 pr-6' : ''}
                >
                  <div className="text-4xl md:text-5xl font-bold mb-2" style={{ color: 'hsl(var(--accent))' }}>
                    {stat.value}
                  </div>
                  <div className="font-semibold mb-2" style={{ color: 'hsl(var(--dark-section-text))' }}>
                    {stat.label}
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--dark-section-muted))' }}>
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
            className="mt-16"
          >
            <div className="flex items-end justify-center gap-12 h-64">
              {[
                { month: '03-25', value: 20 },
                { month: '04-25', value: 36 },
                { month: '05-25', value: 80 },
                { month: '06-25', value: 62 }
              ].map((bar, idx) => (
                <div key={idx} className="flex flex-col items-center gap-3">
                  <div className="text-sm font-semibold" style={{ color: bar.value === 80 ? 'hsl(var(--accent))' : 'hsl(var(--dark-section-text))' }}>
                    {bar.value}%
                  </div>
                  <div
                    className="w-16 rounded-t-lg transition-all duration-1000"
                    style={{
                      height: `${bar.value * 2.5}px`,
                      backgroundColor: bar.value === 80 ? 'hsl(var(--accent))' : 'rgba(255, 255, 255, 0.4)'
                    }}
                  ></div>
                  <div className="text-xs" style={{ color: 'hsl(var(--dark-section-muted))' }}>
                    {bar.month}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* NOSSA EQUIPE */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="flex items-center gap-2 text-foreground/60 mb-4">
                <Plus size={20} />
                <span className="text-sm font-medium">A nossa equipa</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ fontFamily: 'var(--app-font-serif)' }}>
                Liderança que inspira confiança
              </h2>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                A nossa equipa de liderança reúne visão estratégica e excelência operacional, o que garante que cada cliente recebe orientação especializada e resultados mensuráveis.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#"
                  className="px-8 py-4 rounded-full bg-secondary text-secondary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  Conhecer a equipa
                </a>
                <a
                  href="#"
                  className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity inline-flex items-center gap-2"
                >
                  Oportunidades de carreira
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </motion.div>

            {/* Right Column - Cards */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-2 gap-6"
            >
              <motion.div variants={fadeUp} className="relative aspect-[3/4] rounded-2xl overflow-hidden group">
                <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80" alt="Daniel Morgan" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="bg-white rounded-xl p-4 shadow-lg">
                    <div className="font-bold text-foreground">Daniel Morgan</div>
                    <div className="text-sm text-muted-foreground">Presidente</div>
                  </div>
                </div>
              </motion.div>
              <motion.div variants={fadeUp} className="relative aspect-[3/4] rounded-2xl overflow-hidden group mt-8">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" alt="Sofia Bennett" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="bg-white rounded-xl p-4 shadow-lg">
                    <div className="font-bold text-foreground">Sofia Bennett</div>
                    <div className="text-sm text-muted-foreground">Gerente de Negócios</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* POR QUE OS CLIENTES NOS ESCOLHEM (Bento grid) */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 md:grid-rows-2 gap-6"
          >
            {/* Card 1 (col 1, spans 2 rows) */}
            <motion.div variants={fadeUp} className="md:col-span-1 md:row-span-2 rounded-3xl p-8 md:p-10 flex flex-col items-start justify-between" style={{ backgroundColor: '#0D2B22' }}>
              <div>
                <div className="inline-flex items-center gap-2 bg-white text-foreground px-4 py-2 rounded-full text-sm font-medium mb-12">
                  <Plus size={16} />
                  <span>Nossos Valores</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6" style={{ fontFamily: 'var(--app-font-serif)' }}>
                  Porque é que os clientes nos escolhem
                </h3>
                <p className="text-white/70 text-lg leading-relaxed mb-12">
                  Vamos além da consultoria tradicional, ao combinar experiência financeira com visão estratégica.
                </p>
              </div>
              <a href="#" className="inline-flex items-center gap-2 bg-white text-foreground px-6 py-3.5 rounded-full font-medium hover:bg-white/90 transition-colors w-max">
                Agendar uma consulta
                <ArrowUpRight size={18} />
              </a>
            </motion.div>

            {/* Card 2 (col 2, row 1) */}
            <motion.div variants={fadeUp} className="md:col-start-2 md:row-start-1 rounded-3xl p-8" style={{ backgroundColor: '#F0EFEB' }}>
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                <Target size={24} className="text-foreground" />
              </div>
              <h4 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--app-font-serif)' }}>
                Estratégias personalizadas
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Cada cliente recebe soluções financeiras e de negócios personalizadas, alinhadas com os seus objectivos específicos.
              </p>
            </motion.div>

            {/* Card 3 (col 3, row 1) */}
            <motion.div variants={fadeUp} className="md:col-start-3 md:row-start-1 rounded-3xl p-8 flex flex-col justify-between" style={{ backgroundColor: '#C4F17E' }}>
              <div>
                <h4 className="text-2xl font-bold mb-4 text-foreground" style={{ fontFamily: 'var(--app-font-serif)' }}>
                  Crescimento sustentável
                </h4>
                <p className="text-foreground/80 leading-relaxed mb-6">
                  Concentramo-nos não apenas em resultados imediatos, mas também no valor e na resiliência a longo prazo.
                </p>
              </div>
              {/* Bar chart inline SVG */}
              <div className="flex items-end gap-3 h-24 mt-auto">
                <div className="flex flex-col items-center gap-2 flex-1">
                  <span className="text-xs font-semibold text-foreground/70">55%</span>
                  <div className="w-full bg-foreground/20 rounded-t-md" style={{ height: '55%' }}></div>
                  <span className="text-[10px] text-foreground/50">2022</span>
                </div>
                <div className="flex flex-col items-center gap-2 flex-1">
                  <span className="text-xs font-semibold text-foreground/70">72%</span>
                  <div className="w-full bg-foreground/40 rounded-t-md" style={{ height: '72%' }}></div>
                  <span className="text-[10px] text-foreground/50">2023</span>
                </div>
                <div className="flex flex-col items-center gap-2 flex-1">
                  <span className="text-xs font-bold text-foreground">87%</span>
                  <div className="w-full bg-foreground rounded-t-md" style={{ height: '87%' }}></div>
                  <span className="text-[10px] text-foreground/70">2024</span>
                </div>
              </div>
            </motion.div>

            {/* Card 4 (col 2, row 2) */}
            <motion.div variants={fadeUp} className="md:col-start-2 md:row-start-2 rounded-3xl overflow-hidden min-h-[300px]">
              <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80" alt="Profissional" className="w-full h-full object-cover" />
            </motion.div>

            {/* Card 5 & 6 Stacked in col 3, row 2 */}
            <motion.div variants={staggerContainer} className="md:col-start-3 md:row-start-2 grid grid-rows-2 gap-6">
              {/* Card 5 (purple) */}
              <motion.div variants={fadeUp} className="rounded-3xl p-6 flex flex-col justify-center" style={{ backgroundColor: '#E8E4FF' }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-white flex-shrink-0 flex items-center justify-center">
                    <Trophy size={18} className="text-foreground" />
                  </div>
                  <h4 className="text-xl font-bold" style={{ fontFamily: 'var(--app-font-serif)' }}>Experiência comprovada</h4>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  Décadas de experiência em finanças e contabilidade garantem soluções precisas, fiáveis e eficazes.
                </p>
              </motion.div>
              {/* Card 6 (yellow) */}
              <motion.div variants={fadeUp} className="rounded-3xl p-6 flex flex-col justify-center" style={{ backgroundColor: '#FFF9E0' }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-white flex-shrink-0 flex items-center justify-center">
                    <Handshake size={18} className="text-foreground" />
                  </div>
                  <h4 className="text-xl font-bold" style={{ fontFamily: 'var(--app-font-serif)' }}>Parceria de confiança</h4>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  A nossa abordagem baseia-se na transparência, integridade e colaboração duradoura.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-16 items-end">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="flex items-center gap-2 text-foreground/60 mb-4">
                <Plus size={20} />
                <span className="text-sm font-medium">Depoimentos</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight" style={{ fontFamily: 'var(--app-font-serif)' }}>
                O que os nossos clientes dizem
              </h2>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.2 }}>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                Temos orgulho em firmar parcerias com empresas e indivíduos que confiam em nós para orientar a sua jornada financeira.
              </p>
            </motion.div>
          </div>

          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={staggerContainer}
            className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            {/* Card 1 */}
            <motion.div variants={fadeUp} className="break-inside-avoid bg-foreground text-background rounded-2xl p-8 shadow-sm">
              <div className="mb-6">
                <div className="font-bold text-lg">David Collins</div>
                <div className="text-sm text-background/70">Fundador, GreenCore Industries</div>
              </div>
              <p className="text-background/90 text-lg leading-relaxed mb-8 font-medium">
                "A equipa orientou-nos perfeitamente numa aquisição complexa. A sua precisão e profissionalismo tornaram o processo muito mais tranquilo do que alguma vez imaginamos."
              </p>
              <div className="flex items-center justify-between border-t border-background/20 pt-6">
                <div>
                  <div className="text-2xl font-bold" style={{ color: 'hsl(var(--accent))' }}>$250M+</div>
                  <div className="text-sm text-background/70">Aquisição</div>
                </div>
                <div className="w-px h-10 bg-background/20"></div>
                <div>
                  <div className="text-2xl font-bold" style={{ color: 'hsl(var(--accent))' }}>100%</div>
                  <div className="text-sm text-background/70">Taxa de sucesso</div>
                </div>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div variants={fadeUp} className="break-inside-avoid bg-card rounded-2xl p-8 shadow-sm border border-border">
              <div className="text-[#F59E0B] mb-6 text-xl tracking-widest">★★★★★</div>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                "A vossa experiência em planeamento financeiro deu-nos clareza e confiança na tomada de decisões empresariais importantes. Vimos melhorias notáveis tanto no crescimento como na estabilidade."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground font-bold">
                  LM
                </div>
                <div>
                  <div className="font-bold text-foreground">Laura Mitchell</div>
                  <div className="text-sm text-muted-foreground">CEO, Horizon Tech</div>
                </div>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div variants={fadeUp} className="break-inside-avoid bg-card rounded-2xl p-8 shadow-sm border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground font-bold">
                  AS
                </div>
                <div>
                  <div className="font-bold text-foreground">Anita Sharma</div>
                  <div className="text-sm text-muted-foreground">CFO, Grupo EcoBuild</div>
                </div>
              </div>
              <p className="text-muted-foreground text-base leading-relaxed">
                "Com a vossa consultoria em garantia de sustentabilidade, conseguimos fortalecer a confiança das partes interessadas e, ao mesmo tempo, manter-nos à frente dos requisitos regulatórios."
              </p>
            </motion.div>

            {/* Card 4 */}
            <motion.div variants={fadeUp} className="break-inside-avoid bg-card rounded-2xl p-8 shadow-sm border border-border">
              <div className="text-[#F59E0B] mb-6 text-xl tracking-widest">★★★★★</div>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                "Os vossos insights de planeamento financeiro transformaram completamente a abordagem da nossa empresa em relação ao orçamento e à previsão. A clareza e a confiança que adquirimos foram inestimáveis."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground font-bold">
                  ER
                </div>
                <div>
                  <div className="font-bold text-foreground">Ethan Reynolds</div>
                  <div className="text-sm text-muted-foreground">CFO, Grupo NovaEdge</div>
                </div>
              </div>
            </motion.div>

            {/* Card 5 */}
            <motion.div variants={fadeUp} className="break-inside-avoid bg-card rounded-2xl p-8 shadow-sm border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground font-bold">
                  CN
                </div>
                <div>
                  <div className="font-bold text-foreground">Clara Nguyen</div>
                  <div className="text-sm text-muted-foreground">Diretor Geral, Veritas Holdings</div>
                </div>
              </div>
              <p className="text-muted-foreground text-base leading-relaxed">
                "Trabalhar com a equipa durante a reestruturação do nosso negócio foi transformador. A orientação estratégica ajudou-nos a recuperar a estabilidade e a identificar novas oportunidades de crescimento."
              </p>
            </motion.div>

            {/* Card 6 (Image CTA) */}
            <motion.div variants={fadeUp} className="break-inside-avoid relative rounded-2xl overflow-hidden shadow-sm aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&q=80" alt="Pronto para começar" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute bottom-4 right-4 left-4 bg-white rounded-xl p-6">
                <h4 className="text-lg font-bold mb-4 leading-tight text-foreground" style={{ fontFamily: 'var(--app-font-serif)' }}>
                  Pronto para alcançar resultados como estes?
                </h4>
                <a href="#contato" className="inline-flex items-center gap-2 bg-foreground text-background px-5 py-2.5 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors w-max">
                  Contacte-nos hoje
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-2 text-foreground/60 mb-4">
              <Plus size={20} />
              <span className="text-sm font-medium">Perguntas frequentes</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ fontFamily: 'var(--app-font-serif)' }}>
              Perguntas frequentes
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Compilámos respostas para algumas das perguntas mais comuns sobre os nossos serviços de consultoria, processos e parcerias.
            </p>
          </motion.div>

          <div className="space-y-4">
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
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-semibold text-foreground text-lg">{faq.q}</span>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-foreground text-background' : 'bg-muted text-foreground'}`}>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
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
                        <div className="px-6 pb-6 pt-0 text-muted-foreground leading-relaxed">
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

      {/* BLOG / RECURSOS */}
      <section id="recursos" className="py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-2xl">
              <div className="flex items-center gap-2 text-foreground/60 mb-4">
                <Plus size={20} />
                <span className="text-sm font-medium">Blog</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight" style={{ fontFamily: 'var(--app-font-serif)' }}>
                Insights que moldam decisões financeiras mais inteligentes
              </h2>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.2 }}>
              <a href="#" className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors whitespace-nowrap">
                Explorar todos os artigos
                <ArrowUpRight size={18} />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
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
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-3">{article.date}</div>
                  <h3 className="text-2xl font-bold mb-3 leading-snug group-hover:text-foreground/80 transition-colors" style={{ fontFamily: 'var(--app-font-serif)' }}>
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {article.summary}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-28 md:py-32" style={{ backgroundColor: '#E8E4FF' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 bg-white text-foreground px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Plus size={16} />
              <span>Entre em contacto</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-8 text-foreground" style={{ fontFamily: 'var(--app-font-serif)' }}>
              Seja parceiro de especialistas que entendem a sua visão financeira
            </h2>
            
            <p className="text-xl text-foreground/70 leading-relaxed mb-12 max-w-2xl">
              Vamos discutir como as nossas soluções de consultoria podem ajudar a planear de forma mais inteligente, crescer mais forte e alcançar um sucesso duradouro.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#servicos"
                className="px-8 py-4 rounded-full bg-white text-foreground font-medium border border-border hover:bg-white/80 transition-colors"
              >
                Os nossos serviços
              </a>
              <a
                href="#contato"
                className="px-8 py-4 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 transition-colors inline-flex items-center gap-2"
              >
                Contacte-nos
                <ArrowUpRight size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-8 h-8">
                  <div className="absolute inset-0 bg-foreground transform rotate-45 rounded-sm"></div>
                  <div className="absolute inset-0 bg-foreground transform rotate-45 translate-x-1 translate-y-1 rounded-sm opacity-60"></div>
                </div>
                <span className="text-xl font-semibold" style={{ fontFamily: 'var(--app-font-serif)' }}>
                  FinConsult
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Consultoria financeira de confiança para o seu futuro.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Serviços</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Planeamento Financeiro</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Gestão de Património</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Consultoria de Portfólio</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Carreira</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contacto</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Termos</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2025 FinConsult. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}

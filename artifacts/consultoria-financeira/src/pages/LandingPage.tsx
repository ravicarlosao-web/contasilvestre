import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Plus, Check, Menu, X } from 'lucide-react';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

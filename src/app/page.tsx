'use client';
import React from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import {
  ShieldAlert, Activity, BrainCircuit, Scan,
  Thermometer, Cable, Zap, BatteryCharging,
  Send, CheckCircle2, ChevronRight, ArrowRight
} from 'lucide-react';

const solutions = [
  { title: 'SafeGuard Vision',   icon: <ShieldAlert size={22} />, tags: ['Visão Computacional', 'Modbus/OPC-UA', 'Segurança'], description: 'Sistema de segurança industrial com Visão Computacional e integração ao CLP para parada de emergência autônoma.' },
  { title: 'SensorPredict',      icon: <Activity size={22} />,    tags: ['Soft Sensors', 'PLS', 'LSTM', 'OPC-UA'],             description: 'Soft Sensors inteligentes para inferência de qualidade em tempo real em processos não lineares.' },
  { title: 'Smart PID Edge',     icon: <BrainCircuit size={22} />,tags: ['Fuzzy Logic', 'RL', 'PID Tuning', 'Edge'],          description: 'Otimização autônoma de malhas PID com Lógica Fuzzy e Aprendizado por Reforço em plataforma edge.' },
  { title: 'VirtualSieve',       icon: <Scan size={22} />,        tags: ['Segmentação', 'Controle de Qualidade'],              description: 'Análise granulométrica em tempo real por visão computacional, eliminando peneiramentos manuais.' },
  { title: 'OpcUA Wrapper',      icon: <Cable size={22} />,       tags: ['OPC DA', 'OPC-UA', 'IIoT'],                         description: 'Encapsula dados de servidores OPC DA e os expõe como endpoint OPC-UA com configurador visual.' },
  { title: 'Tríade Energia',     icon: <Zap size={22} />,         tags: ['Gestão de Energia', 'KPIs Industriais'],            description: 'Dashboard avançado para monitoramento de consumo de energia e controle de demanda de pico.' },
  { title: 'UPS-Monitor',        icon: <BatteryCharging size={22} />, tags: ['LoRaWAN', 'SNMP', 'Telemetria'],               description: 'Gestão centralizada de nobreaks com integração SNMP, IoT via LoRaWAN e motor de alarmes.' },
  { title: 'Instrumentação',     icon: <Thermometer size={22} />, tags: ['Temperatura', 'Medição', 'Campo'],                 description: 'Soluções especializadas de instrumentação e medição de temperatura para processos rigorosos.' },
];

const projects = [
  { client: 'Chemtrade',            desc: 'Testes de Trip de intertravamentos, adequação de malhas a HAZOP/LOPA (SIS), otimização de malhas de H₂ e certificação de redes ProfiBus-DP.' },
  { client: 'Elkem Carboderivados', desc: 'Modernização de telas (HCD), padronização da base de dados PCSD (Emerson DeltaV) e fornecimento de mão-de-obra especializada mensal.' },
  { client: 'Elkem Carboindustrial',desc: 'Engenharia básica e detalhada, automação da Fábrica de Pasta 2, fabricação de painéis Siemens e treinamento das equipes de operação.' },
  { client: 'Grupo Biancogres',     desc: 'Otimizações de estratégias de controle no sistema de automação da Área da Cogeração.' },
  { client: 'Oiltaking',            desc: 'Contrato de fornecimento mensal de mão-de-obra especializada em automação para apoio às equipes de engenharia, manutenção e operação.' },
  { client: 'Real Café',            desc: 'Análise e sintonia de malhas, diagnósticos de redes Foundation FieldBus e Devicenet e atendimentos emergenciais.' },
  { client: 'SGS / ArcelorMittal',  desc: 'Automação do Sistema de Refrigeração de Mancais da Máquina de Lingotamento Contínuo 3 (MLC#3).' },
  { client: 'SGS / Vale',           desc: 'Automação da Estação de Tratamento de Efluentes — ETE Sul.' },
];

const values = [
  { title: 'Missão',  text: 'Prover soluções de engenharia de alta performance que garantam segurança, estabilidade e eficiência para a indústria de base.' },
  { title: 'Visão',   text: 'Ser referência nacional na modernização tecnológica do chão de fábrica, conectando o sensor de campo ao controle avançado.' },
  { title: 'Valores', text: 'Excelência técnica, segurança irrestrita, compromisso com resultados mensuráveis, integridade e inovação contínua.' },
];

export default function Home() {
  const [formState, setFormState] = React.useState({ name: '', email: '', msg: '' });
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'done'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => setStatus('done'), 1600);
  };

  const inputStyle: React.CSSProperties = {
    background: 'var(--bg-main)',
    border: '1px solid var(--border-color)',
    borderRadius: '4px',
    padding: '0.85rem 1rem',
    color: 'var(--text-main)',
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    outline: 'none',
    width: '100%',
    transition: 'border-color 0.2s',
  };
  const labelStyle: React.CSSProperties = {
    fontFamily: 'var(--font-heading)',
    fontSize: '0.7rem',
    fontWeight: 600,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.1em',
    color: 'var(--text-muted)',
    marginBottom: '0.4rem',
    display: 'block',
  };

  return (
    <>
      <Navbar />
      <div className="grid-bg" />

      <main style={{ position: 'relative', zIndex: 1 }}>
        {/* ── HERO ── */}
        <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '76px', position: 'relative', overflow: 'hidden' }}>
          {/* blue radial glow */}
          <div className="radial-glow" style={{ width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(46,107,230,0.12) 0%, transparent 70%)', top: '10%', right: '-10%' }} />

          <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '4rem', paddingBottom: '4rem' }}>
            <div className="animate-fade-in delay-100">
              <span className="eyebrow">Automação · Controle · Otimização</span>
            </div>
            <h1 className="heading-xl animate-fade-in delay-200" style={{ marginTop: '1.25rem', marginBottom: '1.5rem', maxWidth: '820px', color: 'var(--text-main)' }}>
              INTELIGÊNCIA PARA A<br />
              <span className="text-gradient">INDÚSTRIA DE PROCESSO</span>
            </h1>
            <p className="animate-fade-in delay-300" style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', maxWidth: '560px', marginBottom: '2.5rem' }}>
              A Tríade Automação entrega serviços e soluções avançadas para os setores químico, alimentício, petroquímico, de mineração e siderurgia.
            </p>
            <div className="animate-fade-in delay-400" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#solucoes" className="btn btn-primary">
                Ver Soluções <ChevronRight size={16} />
              </a>
              <a href="#fale-conosco" className="btn btn-outline">
                Fale Conosco
              </a>
            </div>

            {/* Stats strip */}
            <div className="animate-fade-in delay-500" style={{ display: 'flex', gap: '3rem', marginTop: '5rem', paddingTop: '3rem', borderTop: '1px solid var(--border-color)', flexWrap: 'wrap' }}>
              {[['20+', 'Anos de Experiência'], ['50+', 'Projetos Entregues'], ['10+', 'Clientes Ativos'], ['5', 'Setores Industriais']].map(([num, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary)', lineHeight: 1 }}>{num}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ── QUEM SOMOS ── */}
        <section id="quem-somos" className="section" style={{ backgroundColor: 'var(--bg-surface)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>
              <div>
                <span className="eyebrow">A empresa</span>
                <h2 className="heading-lg" style={{ marginTop: '0.75rem' }}>
                  Quem <span className="text-gradient">Somos</span>
                </h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', fontSize: '1.05rem' }}>
                  A Tríade Automação é especializada em prover serviços e soluções avançadas para a indústria de processos contínuos — química, alimentícia, petroquímica, mineração e siderurgia.
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
                  Aliamos fundamentos sólidos de engenharia de processos com inovações tecnológicas para otimizar malhas, modernizar arquiteturas de controle e garantir máxima eficiência e segurança operacional.
                </p>
                <a href="#projetos" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginTop: '2rem', color: 'var(--primary)', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Ver Nossos Projetos <ArrowRight size={16} />
                </a>
              </div>

              <div style={{ display: 'grid', gap: '1.25rem' }}>
                {values.map(v => (
                  <div key={v.title} style={{ padding: '1.75rem', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-card)', borderRadius: '4px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '3px', height: '100%', background: 'linear-gradient(180deg, var(--primary), var(--accent))' }} />
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{v.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{v.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ── SOLUÇÕES ── */}
        <section id="solucoes" className="section">
          <div className="container">
            <div style={{ maxWidth: '600px', marginBottom: '3.5rem' }}>
              <span className="eyebrow">Portfólio Tecnológico</span>
              <h2 className="heading-lg" style={{ marginTop: '0.75rem' }}>
                Soluções <span className="text-gradient">Avançadas</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)' }}>
                Ferramentas proprietárias e serviços de engenharia desenvolvidos para superar os gargalos críticos da indústria de base.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {solutions.map(s => (
                <ProductCard key={s.title} title={s.title} description={s.description} icon={s.icon} tags={s.tags} />
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ── PROJETOS ── */}
        <section id="projetos" className="section" style={{ backgroundColor: 'var(--bg-surface)' }}>
          <div className="container">
            <div style={{ maxWidth: '600px', marginBottom: '3.5rem' }}>
              <span className="eyebrow">Histórico de Entrega</span>
              <h2 className="heading-lg" style={{ marginTop: '0.75rem' }}>
                Projetos em <span className="text-gradient">Destaque</span>
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              {projects.map((p, i) => (
                <div key={i} style={{ padding: '1.75rem', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-card)', borderRadius: '4px', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, var(--primary), var(--accent))', opacity: 0.6 }} />
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.6rem' }}>{p.client}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', lineHeight: 1.65 }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ── CLIENTES ── */}
        <section id="clientes" className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="eyebrow">Quem Confia na Tríade</span>
              <h2 className="heading-lg" style={{ marginTop: '0.75rem' }}>
                Nossos <span className="text-gradient">Clientes</span>
              </h2>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '2.5rem 4rem' }}>
              {Array.from({ length: 10 }, (_, i) => (
                <div
                  key={i}
                  style={{ position: 'relative', width: '130px', height: '70px', filter: 'grayscale(100%) brightness(0.7)', transition: 'all 0.3s ease', cursor: 'default' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.filter = 'grayscale(0%) brightness(1)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.filter = 'grayscale(100%) brightness(0.7)'; }}
                >
                  <Image src={`/assets/clientes/logo${i + 1}.jpg`} alt={`Cliente ${i + 1}`} fill style={{ objectFit: 'contain' }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ── FALE CONOSCO ── */}
        <section id="fale-conosco" className="section" style={{ backgroundColor: 'var(--bg-surface)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>
              {/* Left col */}
              <div>
                <span className="eyebrow">Entre em Contato</span>
                <h2 className="heading-lg" style={{ marginTop: '0.75rem' }}>
                  Fale <span className="text-gradient">Conosco</span>
                </h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.05rem' }}>
                  Entre em contato com nossa equipe de engenharia para agendarmos uma avaliação do seu processo industrial.
                </p>

                {[
                  { label: 'Email',   value: 'contato@triadeautomacao.com.br' },
                  { label: 'Website', value: 'www.triadeautomação.com.br' },
                ].map(c => (
                  <div key={c.label} style={{ marginBottom: '1.5rem' }}>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{c.label}</div>
                    <div style={{ color: 'var(--text-main)', fontSize: '1.05rem' }}>{c.value}</div>
                  </div>
                ))}
              </div>

              {/* Form */}
              <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '4px', padding: '2.5rem' }}>
                {status === 'done' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '280px', gap: '1rem', textAlign: 'center' }}>
                    <CheckCircle2 size={48} color="var(--primary)" />
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--text-main)' }}>Mensagem Enviada!</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Nossa equipe entrará em contato em breve.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div>
                      <label style={labelStyle}>Nome Completo</label>
                      <input
                        type="text" required value={formState.name}
                        onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                        onBlur={e => e.target.style.borderColor = 'var(--border-color)'}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Email Corporativo</label>
                      <input
                        type="email" required value={formState.email}
                        onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                        onBlur={e => e.target.style.borderColor = 'var(--border-color)'}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Mensagem</label>
                      <textarea
                        required rows={4} value={formState.msg}
                        onChange={e => setFormState(s => ({ ...s, msg: e.target.value }))}
                        style={{ ...inputStyle, resize: 'vertical' }}
                        onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                        onBlur={e => e.target.style.borderColor = 'var(--border-color)'}
                      />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={status === 'loading'}>
                      {status === 'loading' ? 'Enviando…' : <><Send size={16} /> Enviar Mensagem</>}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

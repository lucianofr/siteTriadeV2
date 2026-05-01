'use client';
import React from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { ShieldAlert, Activity, BrainCircuit, Scan, Thermometer, Cable, Zap, BatteryCharging, Send, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Home() {
  const [formStatus, setFormStatus] = React.useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  return (
    <>
      <Navbar />
      <div className="grid-bg" />
      <div className="noise-overlay" />
      
      <main>
        {/* HERO SECTION */}
        <section style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          paddingTop: '80px',
          position: 'relative',
        }}>
          <div className="container" style={{ position: 'relative', zIndex: 10 }}>
            <div style={{ maxWidth: '800px' }} className="animate-fade-in delay-100">
              <div style={{ 
                display: 'inline-block', 
                padding: '0.25rem 1rem', 
                backgroundColor: 'rgba(255, 184, 0, 0.1)', 
                color: 'var(--primary)', 
                border: '1px solid var(--primary)', 
                fontFamily: 'var(--font-heading)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '2rem',
                fontSize: '0.85rem'
              }}>
                Engenharia de Processos Avançada
              </div>
              <h1 className="heading-xl" style={{ marginBottom: '1.5rem', color: '#FFF' }}>
                INTELIGÊNCIA E CONTROLE PARA O <span className="text-gradient">CHÃO DE FÁBRICA</span>
              </h1>
              <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '600px' }}>
                A Tríade Automação eleva o patamar produtivo da indústria de base integrando as mais avançadas soluções de tecnologia e engenharia.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a href="#solucoes" className="btn btn-primary">Ver Soluções <ChevronRight size={20} style={{ marginLeft: '0.5rem' }} /></a>
                <a href="#fale-conosco" className="btn btn-outline">Fale Conosco</a>
              </div>
            </div>
          </div>
          
          {/* Abstract industrial element */}
          <div style={{
            position: 'absolute',
            right: '5%',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '40vw',
            height: '60vh',
            border: '1px solid var(--border-color)',
            background: 'linear-gradient(135deg, rgba(20,20,25,0.8) 0%, rgba(11,11,14,0.2) 100%)',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
          }}>
            <div style={{ width: '100%', height: '100%', position: 'relative', opacity: 0.5 }}>
              {[...Array(10)].map((_, i) => (
                <div key={i} style={{
                  position: 'absolute',
                  top: `${i * 10}%`,
                  left: 0,
                  width: '100%',
                  height: '1px',
                  backgroundColor: 'var(--primary)',
                  opacity: i % 3 === 0 ? 0.3 : 0.05
                }} />
              ))}
              {[...Array(10)].map((_, i) => (
                <div key={i} style={{
                  position: 'absolute',
                  left: `${i * 10}%`,
                  top: 0,
                  height: '100%',
                  width: '1px',
                  backgroundColor: 'var(--primary)',
                  opacity: i % 3 === 0 ? 0.3 : 0.05
                }} />
              ))}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '150px',
                height: '150px',
                border: '2px solid var(--primary)',
                borderRadius: '50%',
                boxShadow: '0 0 50px rgba(255, 184, 0, 0.2)'
              }} />
            </div>
          </div>
        </section>

        {/* QUEM SOMOS / MISSÃO VISÃO VALORES */}
        <section id="quem-somos" className="section" style={{ backgroundColor: 'var(--bg-surface)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
              <div>
                <h2 className="heading-lg">Quem <span className="text-gradient">Somos</span></h2>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                  A Tríade Automação é uma empresa especializada em prover serviços e soluções avançadas para a indústria de processos contínuos, incluindo os setores químico, alimentício, petroquímico, de mineração e siderurgia.
                </p>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
                  Aliamos o conhecimento profundo dos fundamentos da engenharia de processos com as mais recentes inovações tecnológicas para otimizar malhas, modernizar arquiteturas de controle e garantir a máxima eficiência operacional.
                </p>
              </div>
              
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <div style={{ padding: '2rem', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-surface-elevated)' }}>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Nossa Missão</h3>
                  <p style={{ color: 'var(--text-muted)' }}>Prover soluções tecnológicas e de engenharia de alta performance que garantam segurança, estabilidade e otimização para a indústria de base.</p>
                </div>
                <div style={{ padding: '2rem', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-surface-elevated)' }}>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Nossa Visão</h3>
                  <p style={{ color: 'var(--text-muted)' }}>Ser referência nacional na transição tecnológica do chão de fábrica, integrando desde o sensor de campo até o controle avançado multivariável.</p>
                </div>
                <div style={{ padding: '2rem', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-surface-elevated)' }}>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Nossos Valores</h3>
                  <p style={{ color: 'var(--text-muted)' }}>Excelência técnica, segurança irrestrita, compromisso com resultados concretos, integridade profissional e inovação contínua.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SOLUÇÕES */}
        <section id="solucoes" className="section">
          <div className="container">
            <h2 className="heading-lg" style={{ textAlign: 'center' }}>Soluções <span className="text-gradient">Avançadas</span></h2>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '4rem', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
              Nosso portfólio de soluções inclui ferramentas proprietárias e integradas desenvolvidas para superar os gargalos mais críticos da indústria.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '2rem'
            }}>
              <ProductCard 
                title="SafeGuard Vision"
                description="Sistema de segurança industrial com Visão Computacional (YOLO) e integração direta ao CLP para parada de emergência autônoma."
                icon={<ShieldAlert size={28} />}
                tags={['Visão Computacional', 'Modbus/OPC-UA', 'Segurança']}
              />
              <ProductCard 
                title="SensorPredict"
                description="Criação e operação de Soft Sensors inteligentes em tempo real para inferência de qualidade em processos não lineares."
                icon={<Activity size={28} />}
                tags={['Soft Sensors', 'PLS', 'LSTM', 'OPC-UA']}
              />
              <ProductCard 
                title="Smart PID Edge"
                description="Otimização autônoma de malhas PID usando Lógica Fuzzy e Aprendizado por Reforço (RL) em uma plataforma headless."
                icon={<BrainCircuit size={28} />}
                tags={['Fuzzy Logic', 'RL', 'PID Tuning']}
              />
              <ProductCard 
                title="VirtualSieve"
                description="Análise granulométrica industrial em tempo real através de visão computacional, substituindo peneiramentos manuais."
                icon={<Scan size={28} />}
                tags={['Segmentação', 'Controle de Qualidade']}
              />
              <ProductCard 
                title="OpcUA Wrapper"
                description="Encapsula dados de um servidor OPC DA local e os expõe em um endpoint OPC-UA. Inclui configurador visual e serviço Windows."
                icon={<Cable size={28} />}
                tags={['OPC DA', 'OPC-UA', 'IIoT']}
              />
              <ProductCard 
                title="Tríade Energia"
                description="Dashboard avançado para monitoramento de consumo de energia, análise de demanda de pico e controle de custos industriais em tempo real."
                icon={<Zap size={28} />}
                tags={['Gestão de Energia', 'KPIs Industriais']}
              />
              <ProductCard 
                title="UPS-Monitor"
                description="Telemetria e gestão centralizada para Nobreaks corporativos. Integração SNMP e IoT via LoRaWAN com motor de alarmes."
                icon={<BatteryCharging size={28} />}
                tags={['Monitoramento UPS', 'LoRaWAN', 'SNMP']}
              />
              <ProductCard 
                title="Instrumentação Avançada"
                description="Serviços e soluções de instrumentação especializada e medição de temperatura para processos rigorosos."
                icon={<Thermometer size={28} />}
                tags={['Instrumentação', 'Medição Térmica']}
              />
            </div>
          </div>
        </section>

        {/* PROJETOS */}
        <section id="projetos" className="section" style={{ backgroundColor: 'var(--bg-surface)' }}>
          <div className="container">
            <h2 className="heading-lg" style={{ textAlign: 'center' }}>Projetos em <span className="text-gradient">Destaque</span></h2>
            
            <div style={{ display: 'grid', gap: '2rem', marginTop: '4rem' }}>
              {[
                { client: 'Chemtrade', 
                  desc: 'Testes de Trip dos intertravamentos, adequação de malhas a HAZOP/LOPA (SIS), otimizações de malhas de controle de hidrogênio e certificação de redes ProfiBus-DP.' },
                { client: 'Elkem Participações', 
                  desc: 'Alteração de telas ao conceito HCD, padronização da base de dados PCSD (Emerson DeltaV), automação e verticalização de fábricas, montagem de painéis Siemens e fornecimento de mão-de-obra.' },
                { client: 'Grupo Biancogres', 
                  desc: 'Alterações e otimizações de estratégias de controle no sistema de automação da Área da Cogeração.' },
                { client: 'Real Café', 
                  desc: 'Análise e sintonia de malhas de controle, diagnósticos de redes industriais Foundation FieldBus e Devicenet e atendimentos emergenciais.' },
                { client: 'SGS / ArcelorMittal', 
                  desc: 'Automação do Sistema de Refrigeração de Mancais de Segmento da Máquina de Lingotamento Contínuo 3 (MLC#3).' },
                { client: 'SGS / Vale', 
                  desc: 'Automação da Estação de Tratamento de Efluentes - ETE SUL.' }
              ].map((project, idx) => (
                <div key={idx} style={{
                  padding: '2rem',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-main)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  position: 'relative'
                }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, width: '4px', height: '100%', backgroundColor: 'var(--primary)' }} />
                  <h3 style={{ fontSize: '1.5rem', color: '#FFF', fontFamily: 'var(--font-heading)' }}>{project.client}</h3>
                  <p style={{ color: 'var(--text-muted)' }}>{project.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CLIENTES */}
        <section className="section" style={{ borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <h2 style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '3rem' }}>
              Empresas que confiam na Tríade
            </h2>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '3rem'
            }}>
              {[...Array(10)].map((_, i) => (
                <div key={i} style={{
                  width: '120px',
                  height: '80px',
                  position: 'relative',
                  filter: 'grayscale(100%) opacity(0.6)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.filter = 'grayscale(0%) opacity(1)'}
                onMouseLeave={(e) => e.currentTarget.style.filter = 'grayscale(100%) opacity(0.6)'}>
                  <Image
                    src={`/assets/clientes/logo${i + 1}.jpg`}
                    alt={`Cliente ${i + 1}`}
                    fill
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FALE CONOSCO */}
        <section id="fale-conosco" className="section">
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '4rem'
            }}>
              <div>
                <h2 className="heading-lg">Fale <span className="text-gradient">Conosco</span></h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                  Entre em contato com nossa equipe de engenharia para agendarmos uma avaliação do seu processo industrial.
                </p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Email</h4>
                    <p style={{ color: '#FFF' }}>contato@triadeautomacao.com.br</p>
                  </div>
                  <div>
                    <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Site</h4>
                    <p style={{ color: '#FFF' }}>www.triadeautomação.com.br</p>
                  </div>
                </div>
              </div>
              
              <div style={{
                backgroundColor: 'var(--bg-surface-elevated)',
                padding: '3rem',
                border: '1px solid var(--border-color)',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-1px', left: '-1px',
                  width: '30px', height: '30px',
                  borderTop: '2px solid var(--primary)',
                  borderLeft: '2px solid var(--primary)'
                }} />
                <div style={{
                  position: 'absolute',
                  bottom: '-1px', right: '-1px',
                  width: '30px', height: '30px',
                  borderBottom: '2px solid var(--primary)',
                  borderRight: '2px solid var(--primary)'
                }} />

                {formStatus === 'success' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '1rem', color: 'var(--primary)' }}>
                    <CheckCircle2 size={48} />
                    <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>Mensagem Enviada!</h3>
                    <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>Retornaremos o seu contato em breve.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'var(--font-heading)' }}>NOME COMPLETO</label>
                      <input type="text" required style={{
                        background: 'var(--bg-main)',
                        border: '1px solid var(--border-color)',
                        padding: '1rem',
                        color: '#FFF',
                        fontFamily: 'var(--font-body)',
                        outline: 'none',
                        transition: 'border-color 0.2s'
                      }} 
                      onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                      />
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'var(--font-heading)' }}>EMAIL CORPORATIVO</label>
                      <input type="email" required style={{
                        background: 'var(--bg-main)',
                        border: '1px solid var(--border-color)',
                        padding: '1rem',
                        color: '#FFF',
                        fontFamily: 'var(--font-body)',
                        outline: 'none',
                        transition: 'border-color 0.2s'
                      }} 
                      onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                      />
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'var(--font-heading)' }}>MENSAGEM</label>
                      <textarea required rows={4} style={{
                        background: 'var(--bg-main)',
                        border: '1px solid var(--border-color)',
                        padding: '1rem',
                        color: '#FFF',
                        fontFamily: 'var(--font-body)',
                        outline: 'none',
                        resize: 'vertical',
                        transition: 'border-color 0.2s'
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                      ></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={formStatus === 'submitting'}>
                      {formStatus === 'submitting' ? 'ENVIANDO...' : (
                        <><Send size={18} style={{ marginRight: '0.5rem' }} /> ENVIAR MENSAGEM</>
                      )}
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

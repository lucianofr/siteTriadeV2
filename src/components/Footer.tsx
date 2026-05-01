import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ backgroundColor: 'var(--bg-main)', borderTop: '1px solid var(--border-color)', padding: '4rem 0 2rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <Image src="/assets/logo_original.png" alt="Tríade Automação" width={140} height={40} style={{ objectFit: 'contain', marginBottom: '1rem' }} />
            <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem', maxWidth: '320px' }}>
              Soluções e serviços especializados de automação e controle para a indústria de processo.
            </p>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '1rem' }}>Navegação</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {[['#quem-somos','Quem Somos'],['#solucoes','Soluções'],['#projetos','Projetos'],['#clientes','Clientes'],['#fale-conosco','Fale Conosco']].map(([href, label]) => (
                <li key={href}><Link href={href} style={{ color: 'var(--text-muted)', fontSize: '0.93rem', transition: 'color 0.2s' }} onMouseEnter={e=>(e.currentTarget.style.color='var(--text-main)')} onMouseLeave={e=>(e.currentTarget.style.color='var(--text-muted)')}>{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '1rem' }}>Contato</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem', lineHeight: 1.8 }}>
              contato@triadeautomacao.com.br<br />
              www.triadeautomação.com.br
            </p>
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>© {year} Tríade Automação. Todos os direitos reservados.</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>CNPJ: —</p>
        </div>
      </div>
    </footer>
  );
}

import React from 'react';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--bg-surface)',
      borderTop: '1px solid var(--border-color)',
      padding: '4rem 0 2rem 0',
      marginTop: '4rem'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>TRÍADE AUTOMAÇÃO</h3>
            <p style={{ color: 'var(--text-muted)' }}>Soluções e serviços especializados para a indústria de processo.</p>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Navegação</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><a href="#quem-somos" style={{ color: 'var(--text-muted)' }}>Quem Somos</a></li>
              <li><a href="#solucoes" style={{ color: 'var(--text-muted)' }}>Soluções Avançadas</a></li>
              <li><a href="#projetos" style={{ color: 'var(--text-muted)' }}>Projetos e Clientes</a></li>
              <li><a href="#fale-conosco" style={{ color: 'var(--text-muted)' }}>Contato</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Contato</h4>
            <p style={{ color: 'var(--text-muted)' }}>
              contato@triadeautomacao.com.br<br />
              www.triadeautomação.com.br
            </p>
          </div>
        </div>
        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '2rem',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.9rem'
        }}>
          &copy; {new Date().getFullYear()} Tríade Automação. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}

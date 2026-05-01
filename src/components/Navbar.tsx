'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      backgroundColor: scrolled ? 'rgba(14, 17, 23, 0.96)' : 'rgba(14, 17, 23, 0.7)',
      backdropFilter: 'blur(12px)',
      borderBottom: scrolled ? '1px solid var(--border-color)' : '1px solid transparent',
      transition: 'all 0.3s ease',
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '76px',
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
          <Image
            src="/assets/logo_original.png"
            alt="Tríade Automação"
            width={160}
            height={44}
            style={{ objectFit: 'contain' }}
            priority
          />
        </Link>

        <div style={{
          display: 'flex',
          gap: '2.5rem',
          alignItems: 'center',
          fontFamily: 'var(--font-heading)',
        }}>
          {[
            { label: 'Quem Somos', href: '#quem-somos' },
            { label: 'Soluções',   href: '#solucoes'   },
            { label: 'Projetos',   href: '#projetos'   },
            { label: 'Clientes',   href: '#clientes'   },
          ].map(item => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                color: 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.95rem',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-main)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
            >
              {item.label}
            </Link>
          ))}
          <Link href="#fale-conosco" className="btn btn-primary" style={{ padding: '0.6rem 1.4rem', fontSize: '0.85rem' }}>
            Fale Conosco
          </Link>
        </div>
      </div>
    </nav>
  );
}

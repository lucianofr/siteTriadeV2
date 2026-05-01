import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      backgroundColor: 'rgba(11, 11, 14, 0.9)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-color)',
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '80px',
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
          <Image 
            src="/assets/logo_original.png" 
            alt="Triade Automação" 
            width={180} 
            height={50} 
            style={{ objectFit: 'contain' }}
            priority
          />
        </Link>
        <div style={{ display: 'flex', gap: '2rem', fontFamily: 'var(--font-heading)' }}>
          <Link href="#quem-somos" style={{ color: 'var(--text-main)', fontWeight: 500, fontSize: '1.1rem' }}>Quem Somos</Link>
          <Link href="#solucoes" style={{ color: 'var(--text-main)', fontWeight: 500, fontSize: '1.1rem' }}>Soluções</Link>
          <Link href="#projetos" style={{ color: 'var(--text-main)', fontWeight: 500, fontSize: '1.1rem' }}>Projetos</Link>
          <Link href="#fale-conosco" style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '1.1rem' }}>Fale Conosco</Link>
        </div>
      </div>
    </nav>
  );
}

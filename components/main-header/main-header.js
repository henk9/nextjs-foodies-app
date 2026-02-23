import Image from 'next/image';
import Link from 'next/link';
import MainHeaderBackground from './main-header-background';
import logoImg from '@/assets/logo.png';
import NavLink from './nav-link';
import styles from './main-header.module.css';

export default function MainHeader() {
  return (
    <>
      <MainHeaderBackground />
      <header className={styles.header}>
        <Link className={styles.logo} href='/'>
          <Image src={logoImg} alt='A plate full of food.' preload />
          {/* https://nextjs.org/docs/app/api-reference/components/image */}
          {/* https://nextjs.org/docs/app/api-reference/components/image#priority */}
          NextLevel Food
        </Link>
        <nav className={styles.nav}>
          <ul>
            <li>
              <NavLink href='/meals'>Browse Meals</NavLink>
            </li>
            <li>
              <NavLink href='/community'>Foodies Community</NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

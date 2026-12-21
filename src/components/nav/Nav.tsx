import { NavbarBrand, NavbarCollapse, NavbarToggle, NavLink } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import styles from "./nav.module.css";
import { headers } from 'next/headers';

const links = [
  {
    href: '/painting',
    text: 'Painting & Decorating'
  },
  {
    href: '/tiling',
    text: 'Tiling',
  },
  {
    href: '/flooring',
    text: 'Flooring',
  },
  {
    href: '/services',
    text: 'More Services'
  }, {
    href: '/contact',
    text: 'Contact'
  }];

function Navigation() {
  return (
    <Navbar
      expand="lg"
      className={styles.navbar}
      variant="dark"
    >
      <Container>
        <NavbarBrand
          href="/"
          className={styles.navbarText}
        >
          <img className={styles.navbarImage} src="/logo.png" alt="Glenn The Handyman" height="65px" />
          <div className={styles.logoText}>Glenn The Handyman</div>
        </NavbarBrand>
        <NavbarToggle
          className={styles.navbarButton}
          aria-controls="basic-navbar-nav"
        >

        </NavbarToggle>
        <NavbarCollapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {
              links.map(({ text, href }) =>
                <NavLink
                  key={text}
                  className={styles.navbarText}
                  href={href}
                >
                  {text}
                </NavLink>
              )
            }
          </Nav>
        </NavbarCollapse>
      </Container>
    </Navbar>
  );
}

export default Navigation;
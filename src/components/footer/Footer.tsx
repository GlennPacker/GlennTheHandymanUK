import styles from './footer.module.css';

export default function Footer() {
  return (
    <div className={styles.footerContainer}>
      <div className={`${styles.footer} mx-auto`}>
        <div>
          <strong>Phone:</strong> <a href="tel:+33770262089" className={styles.nolink}>07568 400965 </a><br />
          <strong>Email:</strong> glenn@glennthehandyman.eu
        </div>

        <div>
          <a
            href="https://www.facebook.com/profile.php?id=61557315565267"
            target="_blank"
          >
            <img
              src="/facebook.png"
              alt="facebook"
              height="25px"
            />
          </a>
        </div>

        <div>
          <a
            href="https://www.instagram.com/glennthehandyman/"
            target="_blank"
          >
            <img
              className={styles.insta}
              src="/Insta.png"
              alt="Instagram"
              height="35px"
            />
          </a>
        </div>

        <div className="text-right">
          <p>&copy; {new Date().getFullYear()} Glenn The Handyman. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

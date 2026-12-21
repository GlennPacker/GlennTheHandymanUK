import styles from "./page.module.css";
import { BeforeAndAfter } from "@/components/beforeAndAfter/BeforeAndAfter";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";
import ContactCTA from "@/components/contactCTA/contactCTA";

export const metadata: Metadata = {
  title: 'Gutter Cleaning, Repairs & Installation | Glenn The Handyman',
  description: 'Gutter cleaning, repairs and new gutter installations in Warminster, Bath, Trowbridge, Westbury and Salisbury. Contact Glenn The Handyman for a quote.',
}

const beforeAndAfters = [1, 5, 3, 4, 2, 6, 7].map(i => (
  [
    {
      src: `/gutters/${i} before.jpg`,
      alt: 'gutters before'
    },
    {
      src: `/gutters/${i} after.jpg`,
      alt: 'gutters after'
    }
  ]
))
export default function Gutters() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={`${styles.contentLayout} mx-auto`}>
          <div className={styles.layout}>
            <div>
              <h1>Gutter Cleaning, Repairs & Installation</h1>
              <h2>Gutter Services for Homes & Properties</h2>
              <p>
                Glenn The Handyman provides gutter cleaning, repairs and installation services for homes and properties across Warminster and the surrounding areas.
              </p>
              <p>
                Gutters and downpipes need to be kept clear and in good working order to carry rainwater away from your roof and property. Leaves, moss and other debris can build up over time, while joints, brackets and sections of guttering can become damaged or worn.
              </p>
              <p>
                Whether your gutters need cleaning, a repair or replacing, I can help with practical solutions to keep your rainwater drainage working as it should.
              </p>
            </div>

            <h2>Gutter Cleaning</h2>

            <p>Leaves, moss, twigs and other debris can gradually accumulate in gutters, restricting the flow of rainwater.</p>

            <p>I provide gutter cleaning to remove built-up debris and clear blockages, helping rainwater flow freely through the guttering and downpipes.</p>

            <p>Gutter cleaning can include:</p>

            <ul>
              <li>Removing leaves and accumulated debris.</li>
              <li>Clearing blockages in guttering.</li>
              <li>Checking gutter joints and connections.</li>
              <li>Checking downpipes for blockages.</li>
              <li>Identifying visible damage or areas needing attention.</li>
            </ul>


            <p>Regular cleaning can help keep your guttering in good working order, particularly where properties are surrounded by trees.</p>

            <h2>Gutter Repairs</h2>

            <p>Loose, leaking or damaged gutters can cause problems around the roofline and walls of a property.</p>

            <p>I undertake gutter repairs to address common problems, including:</p>

            <ul>
              <li>Leaking gutter joints and connections.</li>
              <li>Loose or damaged gutter brackets.</li>
              <li>Sagging or misaligned guttering.</li>
              <li>Cracked or damaged gutter sections.</li>
              <li>Leaking or blocked downpipes.</li>
              <li>Replacement of individual gutter sections and fittings.</li>
            </ul>

            <p>Where possible, repairs can be carried out without replacing the entire gutter system.</p>

            <h2>Gutter Installation &amp; Replacement</h2>

            <p>If your existing guttering is beyond repair or you are looking to replace an older system, I can help with new gutter installations.</p>

            <p>This includes removing and replacing existing sections or installing new guttering and downpipes to suit your property.</p>

            <p>Options include uPVC and metal guttering, with different styles and fittings available to suit the roofline and appearance of your home.</p>

            <p>Whether you need a complete replacement or just a new section of guttering, get in touch to discuss the work required.</p>

            <h2>Gutter Services in Warminster &amp; Surrounding Areas</h2>

            <p>Based in Warminster, I provide gutter cleaning, repairs and installation services in the surrounding area, including Bath, Trowbridge, Westbury, Salisbury and nearby villages.</p>

            <p>If you need your gutters cleaned, repaired or replaced, contact Glenn The Handyman to discuss your requirements and arrange a quote.</p>

            <h2>Get in Touch</h2>

            <p>Need help with your gutters?</p>

            <p>Call Glenn The Handyman on <a href="tel:07568400965">07568 400965</a> or use the <a href="/contact">contact form</a> to get in touch and discuss the work you need doing.</p>

            <ContactCTA />
          </div>

          <div className={styles.beforeAndAfterGrid}>
            {beforeAndAfters.map(([before, after], index) => (
              <div key={`before-and-after-${index}`} className={styles.beforeAndAfter}>
                <BeforeAndAfter
                  before={before}
                  after={after}
                  size={{ width: 200, height: 200 }}
                />
              </div>
            ))}
          </div>

        </div>
        <Reviews filter="gutters" />
      </div>
    </main>
  );
}

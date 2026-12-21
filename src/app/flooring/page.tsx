import styles from "./page.module.css";
import { BeforeAndAfter } from "@/components/beforeAndAfter/BeforeAndAfter";
import ContactCTA from "@/components/contactCTA/contactCTA";
import { Gallery } from "@/components/gallery/Gallery";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: 'Laminate & Vinyl Flooring Installation | Glenn The Handyman',
  description: 'Laminate and vinyl flooring installation for homes and rental properties in Warminster, Bath, Trowbridge, Westbury and Salisbury.',
}

const photos = [{
  src: `/flooring/vinyl floor installation.jpg`,
  alt: 'vinyl floor installation'
}, {
  src: `/flooring/oak laminate.jpg`,
  alt: 'Oak Laminate Floor Installation'
}, {
  src: `/flooring/vinyl.jpg`,
  alt: 'vinyl Floor'
}, {
  src: `/flooring/vinyl installation.jpg`,
  alt: 'grey vinyl Floor'
}, {
  src: `/flooring/laminate livingroom floor.jpg`,
  alt: 'Laminate Flooring'
}]

export default function Gutters() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={`${styles.contentLayout} mx-auto`}>
          <div className={styles.layout}>
            <h1>Laminate & Vinyl Flooring Installation</h1>

            <h2>Flooring Installation for Your Home</h2>

            <p>Looking to update the floors in your home? Glenn The Handyman provides laminate and vinyl flooring installation for homeowners and landlords in Warminster and the surrounding areas.</p>

            <p>Whether you're replacing old flooring, updating a single room or completing a larger home improvement project, I can help with fitting new laminate and vinyl flooring.</p>

            <p>From preparing the existing floor to fitting the new flooring and finishing the edges, I take care to achieve a neat and tidy result.</p>

            <h2>Laminate Flooring Installation</h2>

            <p>Laminate flooring is a popular choice for many areas of the home, offering a practical alternative to traditional floor coverings. Available in a wide range of colours and finishes, it can suit everything from modern interiors to more traditional properties.</p>

            <p>I undertake laminate flooring installation in a variety of rooms, including:</p>

            <ul>
              <li>Living rooms and dining rooms</li>
              <li>Bedrooms</li>
              <li>Hallways and entrance areas</li>
              <li>Home offices</li>
              <li>Other suitable internal spaces</li>
            </ul>

            <h2>Vinyl Flooring Installation</h2>

            <p>Vinyl flooring is a versatile and practical option for many rooms, particularly where an easy-to-clean and water-resistant surface is desirable.</p>

            <p>I provide vinyl flooring installation for suitable areas around the home, including:</p>

            <ul>
              <li>Kitchens</li>
              <li>Bathrooms</li>
              <li>Utility rooms</li>
              <li>Living areas</li>
              <li>Other suitable internal floors</li>
            </ul>

            <h2>Floor Preparation & Fitting</h2>

            <p>Proper preparation is important when installing new flooring. The existing surface needs to be suitable for the chosen flooring, with attention given to cleanliness, condition and level.</p>

            <p>Depending on the flooring and the condition of the existing floor, preparation and installation can include:</p>

            <ul>
              <li>Removing existing floor coverings where agreed</li>
              <li>Checking the existing floor surface</li>
              <li>Preparing the surface for installation</li>
              <li>Fitting underlay where required</li>
              <li>Cutting and fitting flooring around edges and obstacles</li>
              <li>Fitting appropriate edging and finishing trims</li>
              <li>Finishing around doorways and thresholds</li>
            </ul>

            <h2>Flooring for Homes & Rental Properties</h2>

            <p>Whether you're updating your own home, preparing a rental property or replacing worn flooring, I can help with your laminate and vinyl flooring requirements.</p>

            <p>From a single room to several areas of your property, get in touch to discuss the work and arrange a quotation.</p>

            <h2>Flooring Installation in Warminster & Surrounding Areas</h2>

            <p>Glenn The Handyman provides laminate and vinyl flooring installation in Warminster, Bath, Trowbridge, Westbury, Salisbury and the surrounding towns and villages.</p>

            <p>If you're planning to replace or update your flooring, contact me to discuss your project.</p>

            <h2>Get a Flooring Quote</h2>

            <p>Thinking about new laminate or vinyl flooring? Get in touch with Glenn The Handyman to discuss your requirements and arrange a quotation.</p>

            <ContactCTA />
          </div>

          <div className={styles.beforeAndAfterGrid}>
            <Gallery
              gallery={photos}
              size={{ width: 200, height: 200 }}
              vertical
            />
          </div>

        </div>
        <Reviews filter="gutters" />
      </div>
    </main>
  );
}

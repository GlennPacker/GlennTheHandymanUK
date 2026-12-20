import styles from "./page.module.css";
import { BeforeAndAfter } from "@/components/beforeAndAfter/BeforeAndAfter";
import Reviews from "@/components/reviews/Reviews";
import { Gallery } from "@/components/gallery/Gallery";
import { Metadata } from "next/dist/lib/metadata/types/metadata-interface";
import ContactCTA from "@/components/contactCTA/contactCTA";

const gallery = [1, 2, 3, 4, 5, 6].map(i => ({
  src: `/tiling/${i}.jpg`,
  alt: 'Tiling'
}));

export const metadata: Metadata = {
  title: 'Tiling Services | Glenn The Handyman',
  description: 'Professional tiling services for bathrooms, kitchens, and other areas in Warminster, Bath, Trowbridge, Westbury and Salisbury.',
}


export default function PropertyServices() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={`${styles.contentLayout} mx-auto`}>
          <div className={styles.layout}>
            <h1>Tiling Services</h1>

            <h2>Wall & Floor Tiling</h2>

            <p>Looking to update your kitchen, bathroom or another area of your home? Glenn The Handyman provides wall and floor tiling services for homeowners and landlords across the local area.</p>

            <p>Whether you're tiling a small area, updating an existing room or completing part of a larger home improvement project, I can help with a range of domestic tiling work.</p>

            <p>From preparing surfaces and setting out tiles to cutting, fitting and grouting, I take care to achieve a neat and consistent finish.</p>

            <h2>Wall Tiling</h2>

            <p>Wall tiles are a practical and attractive choice for many areas of the home. I undertake wall tiling projects in kitchens, bathrooms and other suitable areas.</p>

            <p>Wall tiling services include:</p>

            <ul>
              <li>Kitchen splashbacks</li>
              <li>Bathroom walls</li>
              <li>Shower areas</li>
              <li>Utility rooms</li>
              <li>Decorative and feature tiled areas</li>
            </ul>

            <h2>Floor Tiling</h2>

            <p>Tiled floors are a durable and practical option for many rooms. I undertake domestic floor tiling, helping to update existing spaces or complete new home improvement projects.</p>

            <p>Floor tiling areas include:</p>

            <ul>
              <li>Kitchens</li>
              <li>Bathrooms</li>
              <li>Utility rooms</li>
              <li>Hallways and entrances</li>
              <li>Other suitable internal floor areas</li>
            </ul>

            <h2>Tile Fitting & Finishing</h2>

            <p>A good tiling result depends on careful preparation and accurate fitting. Attention to layout, spacing and cutting helps create a tidy and consistent appearance.</p>

            <p>Tiling work can include:</p>

            <ul>
              <li>Surface preparation</li>
              <li>Measuring and setting out</li>
              <li>Tile cutting and fitting</li>
              <li>Grouting</li>
              <li>Finishing edges and corners</li>
              <li>Replacing individual damaged or missing tiles</li>
            </ul>

            <h2>Tiling for Homes & Rental Properties</h2>

            <p>Whether you're updating your own home, improving a rental property or completing a renovation, I can help with your tiling requirements.</p>

            <p>I work directly with homeowners and landlords, providing a straightforward service from the initial enquiry through to completion.</p>

            <h2>Tiling in Warminster & Surrounding Areas</h2>

            <p>Glenn The Handyman provides tiling services in Warminster, Bath, Trowbridge, Westbury, Salisbury and the surrounding towns and villages.</p>

            <p>If you're planning a tiling project, get in touch to discuss the work and arrange a quotation.</p>

            <h2>Get a Tiling Quote</h2>

            <p>Thinking about new wall or floor tiles? Contact Glenn The Handyman to discuss your project.</p>

            <ContactCTA />
          </div>
          <div className={styles.beforeAndAfterGrid}>
            <Gallery
              gallery={gallery}
              size={{ width: 200, height: 200 }}
            />
          </div>
        </div>

        <Reviews filter="tiling" />
      </div>
    </main >
  );
}

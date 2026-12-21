import { Gallery } from "@/components/gallery/Gallery";
import styles from "./page.module.css";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";
import ContactCTA from "@/components/contactCTA/contactCTA";

export const metadata: Metadata = {
  title: 'Kit Assembly & Installation | Glenn The Handyman',
  description: 'Indoor and outdoor kit assembly including kitchens, bathrooms, flat-pack furniture, sheds, gazebos and ponds in Warminster and surrounding areas.',
}

const gallery = ['installations', 'pool', 'poly-tunnel'].map(i => ({
  src: `/installations/${i}.jpg`,
  alt: `Installation {i}`
}));

export default function Gardening() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={styles.layout}>
          <div className={styles.contentLayout}>
            <div >
              <h1>Kit Assembly & Installation</h1>

              <h2>Indoor & Outdoor Kit Installation</h2>

              <p>Have you purchased a kit that needs assembling and installing? Glenn The Handyman provides kit assembly and installation services for homeowners and property owners in Warminster and the surrounding areas.</p>

              <p>From kitchen and bathroom units to flat-pack furniture, garden buildings and swimming pool kits, I can help with assembling and installing a wide range of supplied products.</p>

              <p>Whether it's a single item or a larger installation project, get in touch to discuss what you have purchased and the work involved.</p>

              <h2>Kitchen Kit Installation</h2>

              <p>Many kitchen units and storage solutions are supplied as flat-pack kits that need assembling and fitting. I can help with installing a variety of kitchen products and units.</p>

              <ul>
                <li>Flat-pack kitchen unit assembly</li>
                <li>Wall and base unit installation</li>
                <li>Kitchen cupboards and storage units</li>
                <li>Kitchen island and breakfast bar kits</li>
                <li>Kitchen shelving and storage solutions</li>
              </ul>

              <h2>Bathroom Kit Installation</h2>

              <p>Bathroom furniture and storage kits are a practical way to update your bathroom. I undertake assembly and installation of supplied bathroom units and products.</p>

              <ul>
                <li>Bathroom vanity units</li>
                <li>Bathroom cabinets and storage</li>
                <li>Bathroom furniture kits</li>
                <li>Shower enclosures and screens</li>
                <li>Bathroom shelving and accessories</li>
              </ul>

              <h2>Flat-Pack Furniture Assembly</h2>

              <p>Flat-pack furniture can be time-consuming to assemble, particularly larger or more complicated items. I provide assembly and fitting services to get your new furniture put together and ready to use.</p>

              <ul>
                <li>Wardrobes and bedroom furniture</li>
                <li>Beds and bedside cabinets</li>
                <li>Desks and office furniture</li>
                <li>Bookcases and shelving units</li>
                <li>Living room furniture</li>
                <li>Storage units and cupboards</li>
              </ul>

              <h2>Outdoor Kit Installation</h2>

              <p>Many outdoor products are supplied as kits requiring assembly and installation. I can help with a range of garden and outdoor installations, from storage buildings to leisure and recreational equipment.</p>

              <ul>
                <li>Garden sheds</li>
                <li>Summerhouses</li>
                <li>Gazebos and pergolas</li>
                <li>Swimming pool kits</li>
                <li>Garden storage buildings</li>
                <li>Outdoor furniture and equipment</li>
                <li>Porches and other supplied outdoor structures</li>
              </ul>

              <h2>Other Kit Assembly & Installation</h2>

              <p>Alongside indoor furniture and outdoor structures, I can help with other supplied products that require assembly and installation around your home and garden.</p>

              <p>If you've purchased a kit that needs putting together or fitting, get in touch to discuss the product and installation requirements.</p>

              <h2>Kit Assembly & Installation in Warminster & Surrounding Areas</h2>

              <p>Glenn The Handyman provides indoor and outdoor kit assembly and installation services in Warminster, Bath, Trowbridge, Westbury, Salisbury and the surrounding towns and villages.</p>

              <p>Contact me to discuss what you have purchased and arrange a quotation.</p>

              <h2>Get an Installation Quote</h2>

              <p>Have a kit that needs assembling or installing? Contact Glenn The Handyman to discuss your requirements.</p>

              <ContactCTA />
            </div>

            <div className={styles.beforeAndAfterGrid}>
              <div className={styles.beforeAndAfter}>
                <Gallery
                  gallery={gallery}
                  size={{ width: 200, height: 200 }}
                  vertical
                />
              </div>
            </div>
          </div>
          <Reviews filter="installations" />
        </div>
      </div>
    </main >
  );
}

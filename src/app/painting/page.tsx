import styles from "./page.module.css";
import { Gallery } from "@/components/gallery/Gallery";
import Reviews from "@/components/reviews/Reviews";
import VideoComponent from "@/components/videoComponent/VideoComponent";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: 'Painting Services | Glenn The Handyman',
  description: 'Interior and exterior painting services for homes and rental properties in Warminster, Bath, Trowbridge, Westbury and Salisbury.',
}

const gallery = [4, 1, 'bedroom freshly painted', 'doors and woodwork', 2, 3, 'freshly painted', 5, 'hall stairs and landing', 8, 'painted livingroom', 'painted bedroom'].map(i => ({
  src: `/painting/${i}.jpg`,
  alt: `Painting: ${i}`
}));

export default function PropertyServices() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={`${styles.contentLayout} mx-auto`}>
          <div className={styles.layout}>
            <h1>Painting Services</h1>
            <h2>Interior & Exterior Painting</h2>
            <p>Looking to freshen up your home with a new coat of paint? Glenn The Handyman provides interior and exterior painting services for homeowners and landlords across the local area.</p>
            <p>Whether you want to repaint a single room, refresh tired walls and ceilings or give the outside of your property a new look, I can help with painting projects of different sizes.</p>
            <p>From initial preparation through to the final coat, I take care to achieve a neat, consistent finish and leave your home clean and tidy.</p>

            <h2>Interior Painting</h2>
            <p>A fresh coat of paint can make a real difference to the appearance of a room. I undertake interior painting projects throughout the home, including individual rooms, hallways, staircases and larger areas.</p>
            <p>Interior painting services include:</p>
            <ul>
              <li>Walls and ceilings</li>
              <li>Bedrooms and living rooms</li>
              <li>Kitchens and bathrooms</li>
              <li>Hallways, landings and staircases</li>
              <li>Doors, frames and skirting boards</li>
              <li>Window frames and interior woodwork</li>
            </ul>

            <h2>Exterior Painting</h2>
            <p>Exterior painting helps keep the outside of your property looking presentable and well maintained. I undertake a range of exterior painting work, from refreshing existing painted surfaces to giving previously painted areas a new finish.</p>
            <p>Exterior painting services include:</p>

            <ul>
              <li>Exterior walls and masonry</li>
              <li>Doors and window frames</li>
              <li>Fascias and exterior woodwork</li>
              <li>Fences and gates</li>
              <li>Other previously painted exterior surfaces</li>
            </ul>

            <h2>Preparation & Woodwork Painting</h2>

            <p>Good preparation is an important part of achieving a satisfactory paint finish. Before painting, surfaces need to be assessed and prepared appropriately to help the paint adhere and produce an even result.</p>
            <p>Preparation can include filling minor imperfections, sanding, removing loose or flaking paint and applying suitable primers where required.</p>
            <p>I also undertake painting of interior and exterior woodwork, including doors, frames, skirting boards, window frames, fences and gates.</p>

            <h2>Painting Services for Homes & Rental Properties</h2>

            <p>Whether you are refreshing your own home, preparing a property for new tenants or simply catching up on some overdue painting, I can help with individual rooms and larger projects.</p>
            <p>I work directly with homeowners and landlords, providing a straightforward service from the initial enquiry through to completion.</p>

            <h2>Painting in Warminster & Surrounding Areas</h2>

            <p>Glenn The Handyman provides painting services in Warminster, Bath, Trowbridge, Westbury, Salisbury and the surrounding towns and villages.</p>

            <p>If you have a painting project in mind, get in touch to discuss the work and arrange a quotation.</p>

            <h2>Get a Painting Quote</h2>

            <p>Thinking about repainting your home or property? Contact Glenn The Handyman to discuss your requirements.</p>


          </div>

          <div className={styles.beforeAndAfterGrid}>
            <div className={styles.beforeAndAfter}>
              <Gallery
                gallery={gallery}
                size={{ width: 200, height: 200 }}
              />
            </div>

          </div>

        </div>


        <Reviews filter="painting" />
      </div>
    </main>
  );
}

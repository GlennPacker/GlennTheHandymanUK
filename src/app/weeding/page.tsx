import ContactCTA from "@/components/contactCTA/contactCTA";
import styles from "./weeding.module.css";
import Reviews from "@/components/reviews/Reviews";
import VideoComponent from "@/components/videoComponent/VideoComponent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Weeding Services in Haute-Vienne | Glenn the Handyman',
  description: 'Weeding services in Haute-Vienne, Creuse and Indre. Regular maintenance and overgrown weed control for homes and holiday properties.',
}

export default function Weeding() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={styles.layout}>
          <div className={styles.videoDivLarge}>
            <VideoComponent
              width="300px"
              height="530px"
              video="54Jbah_d6UY"
            />
          </div>

          <div>
            <h1>Weeding Services</h1>

            <h2>Garden Weeding & Weed Removal</h2>

            <p>Weeds can quickly take over garden beds, borders and paved areas if left unattended. Glenn The Handyman provides garden weeding services to help homeowners keep their outdoor spaces tidy and manageable in Warminster and the surrounding areas.</p>

            <p>Whether you need a one-off garden tidy-up or help clearing established weeds from neglected areas, I can help remove unwanted growth and get your garden back under control.</p>

            <h2>Garden Beds & Borders</h2>

            <p>Weeds growing through flower beds and borders can make a garden look untidy and compete with plants for space. I undertake weeding in garden beds and borders, removing unwanted growth and clearing areas around existing plants.</p>

            <p>Weeding work can include:</p>

            <ul>
              <li>Removing weeds from flower beds and borders</li>
              <li>Clearing established and overgrown weeds</li>
              <li>Removing unwanted vegetation around plants and shrubs</li>
              <li>Clearing weeds from gravel and decorative stone areas</li>
              <li>General garden bed and border tidying</li>
            </ul>
            <div className={styles.gardenImageContainer}>
              <img
                src="/gardening/Weeding-Service-Before.png"
                alt="Weeding Service (Before)"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/Weeding-Service-After.png"
                className={styles.gardeningImage}
                alt="Weeding Service (after)"
              />
              <img
                src="/gardening/Weeding-Service-Before-Garden.png"
                alt="Weeding Service (Before)"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/Weeding-Service-After-Garden.png"
                className={styles.gardeningImage}
                alt="Weeding Service (after)"
              />
            </div>
            <h2>Weed Removal from Paths & Paved Areas</h2>

            <p>Weeds often find their way into gaps between paving slabs, along paths, driveways and around patios. I can help clear unwanted growth from these areas to leave them looking tidier.</p>

            <p>This can include removing weeds from paving joints, gravel paths, patio edges and other hard-surfaced areas around your property.</p>

            <div className={styles.gardenImageContainer}>
              <img
                src="/gardening/weeding-patio-before.jpg"
                alt="Weeding Service (Before)"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/weeding-patio-after.jpg"
                className={styles.gardeningImage}
                alt="Weeding Service (after)"
              />
              <img
                src="/gardening/weeding-gravel-before.jpg"
                alt="Weeding Service (Before)"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/weeding-gravel-after.jpg"
                className={styles.gardeningImage}
                alt="Weeding Service (after)"
              />
            </div>

            <h2>Weed-Retardant Membranes & Materials</h2>

            <p>Laying weed-retardant materials can help reduce unwanted weed growth in garden beds and other areas. I can help prepare suitable areas and install weed-control membranes and other weed-retardant materials.</p>

            <p>This can be useful when creating new planting areas, covering sections of ground or preparing spaces for gravel, bark or decorative stone.</p>

            <div className={styles.gardenImageContainer}>
              <img
                src="/gardening/weed-retardant-material-before.png"
                alt="Weed Prevention & Suppression (Before)"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/weed-retardant-material-preparation.png"
                className={styles.gardeningImage}
                alt="Weed Prevention & Suppression (prepare)"
              />
              <img
                src="/gardening/weed-retardant-material-laying.png"
                alt="Weed Prevention & Suppression (laying)"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/weed-retardant-material-after.png"
                className={styles.gardeningImage}
                alt="Weed Prevention & Suppression (after)"
              />
            </div>

            <h3>Weed Prevention & Suppression</h3>

            <p>Removing weeds is only part of the job. Where appropriate, laying weed-suppressing materials can help reduce future weed growth and make garden maintenance easier.</p>
            <p>I can prepare suitable areas and lay weed-control membranes, landscape fabric and other weed-suppressing materials beneath gravel, bark or decorative stone. These materials can be particularly useful in garden borders, pathways and areas where you want to limit ongoing maintenance.</p>

            <h2>Clearing Overgrown Areas</h2>

            <p>When weeds and unwanted growth have been left to spread, clearing an area can make a big difference to the appearance and usability of a garden.</p>

            <p>I can help tackle overgrown beds, neglected borders and areas where weeds have become established, leaving the space tidier and easier to maintain.</p>


            <h2>Weeding Services in Warminster & Surrounding Areas</h2>

            <p>Glenn The Handyman provides weeding services in Warminster, Bath, Trowbridge, Westbury, Salisbury and the surrounding towns and villages.</p>

            <p>Whether you need a small area cleared or several garden beds and borders brought back under control, get in touch to discuss the work and arrange a quotation.</p>

            <h2>Get a Weeding Quote</h2>

            <p>Need help getting weeds under control? Contact Glenn The Handyman to discuss your garden and the work required.</p>

            <ContactCTA />
          </div>
          <div className={styles.videoDivSmall}>
            <VideoComponent
              width="300px"
              height="530px"
              video="54Jbah_d6UY"
            />
          </div>
        </div>


        <Reviews filter="gardening" />
      </div>
    </main >
  );
}

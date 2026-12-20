import styles from "./hedge-cutting.module.css";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";
import ContactCTA from "@/components/contactCTA/contactCTA";

export const metadata: Metadata = {
  title: 'Hedge Cutting & Trimming | Glenn The Handyman',
  description: 'Hedge cutting, trimming and overgrown hedge maintenance in Warminster, Bath, Trowbridge, Westbury and Salisbury.',
}

export default function HedgeCutting() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={styles.layout}>
          <div>
            <h1>Hedge Cutting & Trimming</h1>

            <h2>Hedge Cutting Services</h2>

            <p>Glenn The Handyman provides hedge cutting and trimming services for homeowners and property owners in Warminster and the surrounding areas.</p>

            <p>Whether you have a small garden hedge that needs a tidy-up or longer, established hedges that have become overgrown, I can help keep them under control and looking neat.</p>

            <p>I undertake hedge trimming, height reduction, shaping and cutting back excessive growth, with work suited to the type, size and condition of the hedge.</p>

            <h2>Hedge Trimming</h2>

            <p>Regular trimming helps maintain the shape and appearance of garden hedges. I can cut back new growth, tidy uneven sides and maintain the height and width of established hedges.</p>

            <p>Hedge trimming includes:</p>

            <ul>
              <li>Routine hedge trimming</li>
              <li>Top and side trimming</li>
              <li>Shaping and tidying hedge lines</li>
              <li>Maintaining hedge height and width</li>
              <li>Cutting back excessive growth</li>
            </ul>

            <div className={styles.gardenImageContainer}>

              <img
                src="/gardening/hedge-cutting 2.png"
                alt="Hedge cutting"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/hedge-cutting-and-pruning.png"
                className={styles.gardeningImage}
                alt="Hedge cutting"
              />

              <img
                src="/gardening/hedge-cutting.png"
                className={styles.gardeningImage}
                alt="Hedge cutting Service"
              />

              <img
                src="/gardening/Hedge-Cutting-Warminister.png"
                className={styles.gardeningImage}
                alt="Hedge cutting and pruning"
              />
            </div>

            <h2>Overgrown Hedge Cutting</h2>

            <p>Hedges that have been left to grow can become difficult to manage and take up more space than intended. I can help reduce excessive growth and bring overgrown hedges back under control.</p>

            <p>Depending on the hedge, this may involve reducing its height, cutting back the sides or carrying out more substantial trimming. The approach will depend on the type of hedge and how much it can be safely reduced.</p>

            <h2>Hedge Cuttings & Tidying Up</h2>

            <p>Once the cutting is complete, the resulting clippings can make a garden look untidy. I can collect and clear away hedge cuttings as part of the job, leaving the surrounding area tidy.</p>

            <h2>Hedge Cutting for Homes & Rental Properties</h2>

            <p>Whether you are maintaining your own garden, looking after a rental property or getting an outdoor space ready for the season, I can help with hedge cutting and trimming.</p>

            <p>Jobs can be arranged as a one-off visit or as part of ongoing property maintenance.</p>

            <h2>Hedge Cutting in Warminster & Surrounding Areas</h2>

            <p>Glenn The Handyman provides hedge cutting services in Warminster, Bath, Trowbridge, Westbury, Salisbury and the surrounding towns and villages.</p>

            <p>If your hedges need trimming or have become overgrown, get in touch to discuss the work and arrange a quotation.</p>

            <h2>Get a Hedge Cutting Quote</h2>

            <p>Need help getting your hedges back into shape? Contact Glenn The Handyman to discuss your requirements.</p>

            <ContactCTA />

          </div>
        </div>


        <Reviews filter="gardening" />
      </div>
    </main >
  );
}

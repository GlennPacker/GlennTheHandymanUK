import Reviews from "@/components/reviews/Reviews";
import styles from "./page.module.css";
import ReviewSummary from "@/components/reviewSummary/reviewSummary";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: 'Glenn The Handyman | Handyman & Property Maintenance',
  description: 'Handyman, home improvement and property maintenance services in Warminster, Bath, Trowbridge, Westbury and Salisbury. Contact Glenn The Handyman for a quote.',
}


export default function Home() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div>
          <h1>
            Glenn The Handyman - Handyman & Property Maintenance
          </h1>
          <h2>
            Handyman Services, Home Improvements & Property Maintenance
          </h2>
          <div>
            <p>Welcome to Glenn The Handyman, providing a range of handyman, home improvement and property maintenance services across Warminster and the surrounding areas.</p>

            <p>Whether you need help with repairs around the home, a room to be redecorated, new flooring installed or general maintenance work, I offer a practical and straightforward service for homeowners, landlords and property owners.</p>

            <p>From smaller household jobs to larger home improvement projects, I take on a variety of work to help keep your property maintained, functional and looking its best.</p>

            <p>You deal directly with me throughout the process, from your initial enquiry and quotation through to the completion of the work.</p>

            <p><strong>Contact me today to discuss your requirements or arrange a quote.</strong></p>
          </div>

          <div className={`${styles.images} pt-4`}>
            {[...Array(6)].map((x, i) =>
              <img
                key={`${i}`}
                src={`/property services/${6 - i}.jpg`}
                alt={`Glenn The Handyman - property services ${6 - i}`}
                className={styles.propertyServicesImage}
                width="230px;"
              />
            )}
          </div>

          <h2 className='pt-4'>Handyman & Home Improvement Services</h2>

          <p>I offer a range of services covering general repairs, installations, maintenance and home improvements.</p>

          <p>Whether you have a single job that needs doing or several things that need attention around your property, I can help.</p>

          <p><strong>Services include:</strong></p>

          <ul>
            <li><strong>General Handyman Repairs</strong> - Everyday household repairs, fixes and those jobs that need attention around the home.</li>
            <li><strong>Home Improvements</strong> - Practical improvements and upgrades to make your home work better for you.</li>
            <li><strong>Tiling</strong> - Wall and floor tiling for kitchens, bathrooms and other areas of the home.</li>
            <li><strong>Laminate Flooring</strong> - Laminate floor installation to update and refresh your rooms.</li>
            <li><strong>Plasterboarding</strong> - Plasterboard installation and repairs for walls and ceilings.</li>
            <li><strong>Electrical Work</strong> - Electrical installations, replacements and general electrical jobs.</li>
            <li><strong>Plumbing</strong> - Plumbing repairs, replacements and general household plumbing work.</li>
            <li><strong>Painting and Decorating</strong> - Interior painting, preparation and decorating to freshen up your home.</li>
            <li><strong>Doors, Gates and Carpentry</strong> - Fitting, building and repairing doors, gates and other wooden features.</li>
            <li><strong>Gutter Services</strong> - Gutter cleaning, repairs and new gutter installation.</li>
            <li><strong>Furniture and Flat-Pack Assembly</strong> - Assembly and installation of flat-pack furniture and household items.</li>
            {/* <li><strong>Kitchen and Bathroom Installations</strong> - Installation and fitting of kitchen and bathroom units and fixtures.</li> */}
            <li><strong>Property Maintenance</strong> - Regular maintenance and care for your property to keep it in good condition.</li>
          </ul>
          <p><a href="/services/">View All Services</a></p>

          <h2>Areas Covered</h2>

          <p>Based in Warminster, I provide handyman and property maintenance services across the surrounding area, including:</p>

          <ul>
            <li>Warminster</li>
            <li>Bath</li>
            <li>Trowbridge</li>
            <li>Westbury</li>
            <li>Salisbury</li>
            <li>Surrounding towns and villages</li>
          </ul>

          <p>If you're unsure whether your property is within my service area, please get in touch.</p>

          <h3 className="pt-3">Why Choose Me</h3>
          <ul>
            <li><strong>Direct contact:</strong> Deal directly with me from your first enquiry to completion.</li>
            <li><strong>A wide range of services:</strong> Help with a variety of household repairs, installations and improvements.</li>
            <li><strong>Straightforward quotations:</strong> Clear pricing before work begins.</li>
            <li><strong>Reliable communication:</strong> Clear arrangements and updates throughout the job.</li>
            <li><strong>Care and attention:</strong> Taking care over the work and leaving the area tidy.</li>
          </ul>

          <h2>Get in Touch</h2>

          <p>Have a job that needs doing around your home or property?</p>

          <p>Whether it's a repair, installation, decorating project or a list of jobs you've been meaning to get around to, I'd be happy to hear from you.</p>

          <p><strong>Call Glenn The Handyman on <a href="tel:07568400965">07568 400965</a></strong></p>

          <p>Alternatively, use the contact form to tell me a little about the work you need doing, and I'll get back to you.</p>
        </div>

        <ReviewSummary />
      </div>
    </main >
  );
}

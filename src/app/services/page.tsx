import Link from "next/link";
import styles from "./page.module.css";
import { headers } from 'next/headers';
import ContactCTA from "@/components/contactCTA/contactCTA";
import { Metadata } from "next";

const services = [
  {
    href: 'painting',
    src: `/painting/painting.jpg`,
    alt: 'painting',
    title: 'Painting',
  }, {
    href: 'flooring',
    src: `/flooring/oak laminate.jpg`,
    alt: 'flooring',
    title: 'Flooring',
  }, {
    href: 'tiling',
    src: `/tiling/tiling.jpg`,
    alt: 'tiling',
    title: 'Tiling',
  },
  {
    href: 'repointing',
    src: `/repointing/repointing category.jpg`,
    alt: 'repointing',
    title: 'Repointing',
  },
  {
    href: '',
    src: `/studwalls/studwall.jpg`,
    alt: 'stud walls',
    title: 'Stud walls',
  }, {
    href: 'gutters',
    src: `/gutters/gutters category.jpg`,
    alt: 'gutter cleaning and repairs',
    title: 'Gutters'
  },
  {
    href: 'installations',
    src: `/installations/pool.jpg`,
    alt: 'kit and flatpack installations',
    title: 'Installations',
  }, {
    href: '',
    src: `/gates/gates category.jpg`,
    alt: 'custom made gates',
    title: 'Gates',
  },
  {
    href: '',
    src: `/repairs/repairs.jpg`,
    alt: 'repairs',
    title: 'Repairs',
  },
  // {
  //   href: '',
  //   src: `/dechetterie/déchèterie.jpg`,
  //   alt: 'Tip Runs',
  //   title: 'Tip Runs',
  // },
  {
    href: 'hedge-cutting',
    src: `/gardening/hedge-cutting 2.png`,
    alt: 'hedge cutting and pruning',
    title: 'Hedge Cutting & Pruning',
  }, {
    href: 'weeding',
    src: `/gardening/weed-retardant and weeding.jpg`,
    alt: 'weeding',
    title: 'Weeds and Prevention',
  }
];

export const metadata: Metadata = {
  title: 'Handyman Services & Home Improvements | Glenn The Handyman',
  description: 'Handyman and property maintenance services including painting, plumbing, electrical work, tiling, installations and repairs in Warminster and surrounding areas.',
}

export default function Services() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={styles.layout}>

          <h1>Handyman & Property Maintenance Services</h1>

          <h2>Home Repairs, Improvements & Installations</h2>

          <div>
            <p>Glenn The Handyman provides a range of handyman, home improvement and property maintenance services for homeowners and landlords in Warminster and the surrounding areas.</p>

            <p>From general household repairs and painting to plumbing, electrical work, tiling and kit installations, I offer practical help with a variety of jobs around the home.</p>

            <p>Whether you have a single job that needs doing or several projects to work through, get in touch to discuss your requirements.</p>
          </div>


          <div className={styles.serviceGrid}>
            {
              services.map(({ href, src, alt, title }) => {
                return href ?
                  (
                    <a
                      key={title}
                      className={styles.cta}
                      href={`/${href}`}
                    >
                      <img
                        src={src}
                        alt={alt}
                        width="230px;"
                        height="240px"
                      />
                      <div>
                        {title}
                      </div>
                    </a>
                  )
                  :
                  <div
                    className={styles.cta}
                    key={title}
                  >
                    <img
                      src={src}
                      alt={alt}
                      width="230px;"
                      height="240px"
                    />
                    <div>
                      {title}
                    </div>
                  </div>
              })
            }
          </div>

          <div>
            <h2 className="pt-3">General Handyman Services</h2>

            <p>There are always jobs around the home that need attention. I undertake a variety of general repairs, fitting and maintenance work, helping you keep your property in good order.</p>

            <ul>
              <li>General household repairs</li>
              <li>Doors, handles and locks</li>
              <li>Fixtures and fittings</li>
              <li>Shelving and picture hanging</li>
              <li>Minor carpentry and repairs</li>
              <li>Furniture and flat-pack assembly</li>
            </ul>

            <h2>Painting & Decorating</h2>

            <p>Interior and exterior painting for homes and rental properties. From refreshing individual rooms to painting doors, woodwork and exterior surfaces, I can help with projects of different sizes.</p>

            <p><a href="/painting">View Painting Services</a></p>

            <h2>Electrical Services</h2>

            <p>Electrical installation and repair work for the home, including a range of everyday electrical jobs and fittings.</p>

            {/* <p><a href="/electrical">View Electrical Services</a></p> */}

            <h2>Plumbing Services</h2>

            <p>Help with household plumbing, repairs, replacements and installations, covering a range of common plumbing requirements around the home.</p>

            {/* <p><a href="/plumbing">View Plumbing Services</a></p> */}

            <h2>Tiling</h2>

            <p>Wall and floor tiling for kitchens, bathrooms and other areas of the home. Services include tile fitting, cutting, grouting and finishing.</p>

            <p><a href="/tiling">View Tiling Services</a></p>

            <h2>Kit Assembly & Installation</h2>

            <p>Assembly and installation of supplied products for both indoor and outdoor use. This includes kitchen and bathroom units, flat-pack furniture, sheds, summerhouses, gazebos and pond kits.</p>

            <p><a href="/installations">View Kit Assembly & Installation</a></p>

            <h2>Laminate Flooring</h2>

            <p>Laminate flooring installation for a range of rooms around the home, helping to update existing floors or complete a home improvement project.</p>

            {/* <p><a href="/laminate-flooring">View Laminate Flooring Services</a></p> */}

            <h2>Gutter Installation & Maintenance</h2>

            <p>Gutter installation, repairs and cleaning to help keep rainwater drainage working as it should. Work includes both replacement and maintenance of existing guttering.</p>

            <p><a href="/gutters">View Gutter Services</a></p>

            <h2>Plasterboarding</h2>

            <p>Plasterboard installation for internal walls and ceilings as part of home improvements, repairs and renovation projects.</p>

            {/* <p><a href="/plasterboarding">View Plasterboarding Services</a></p> */}

            <h2>Services in Warminster & Surrounding Areas</h2>

            <p>Glenn The Handyman provides handyman, home improvement and property maintenance services in Warminster, Bath, Trowbridge, Westbury, Salisbury and the surrounding towns and villages.</p>

            <p>I work directly with homeowners and landlords, providing straightforward quotations and clear communication throughout each job.</p>

            <h2>Request a Quote</h2>

            <p>Have a repair, installation or home improvement project in mind? Get in touch to discuss the work and arrange a quotation.</p>

            <ContactCTA />
          </div>
        </div>
      </div>
    </main >
  );
}

import { FAQS, SERVICES } from './companyContent';

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://kieyverse.in/#organization",
      "name": "KIEY VERSE",
      "legalName": "KIEY VERSE",
      "url": "https://kieyverse.in",
      "logo": {
        "@type": "ImageObject",
        "url": "https://kieyverse.in/logo.png",
        "width": "500",
        "height": "500"
      },
      "description": "Top manpower agency and digital marketing company providing skilled talent resourcing, digital marketing, SEO, SMM, web development, and business consultation across India.",
      "email": "kieyverse@gmail.com",
      "sameAs": [
        "https://www.linkedin.com/company/kiey-verse/",
        "https://www.instagram.com/kieyverse.hq/"
      ],
      "founder": [
        {
          "@type": "Person",
          "name": "Vijayalakshmi",
          "jobTitle": "Cofounder & CEO",
          "worksFor": {
            "@id": "https://kieyverse.in/#organization"
          },
          "sameAs": "https://www.linkedin.com/company/kiey-verse/"
        },
        {
          "@type": "Person",
          "name": "Easwary",
          "jobTitle": "Cofounder & CEO",
          "worksFor": {
            "@id": "https://kieyverse.in/#organization"
          },
          "sameAs": "https://www.linkedin.com/company/kiey-verse/"
        }
      ],
      "knowsAbout": [
        "Manpower Resourcing",
        "Recruitment Services",
        "Digital Marketing",
        "Search Engine Optimization (SEO)",
        "Social Media Marketing",
        "Web Development",
        "Skill Development",
        "Business Consultation"
      ],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Madurai",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://kieyverse.in/#website",
      "url": "https://kieyverse.in",
      "name": "KIEY VERSE",
      "publisher": {
        "@id": "https://kieyverse.in/#organization"
      }
    }
  ]
};

export const servicesCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  "name": "KIEY VERSE Enterprise Services",
  "url": "https://kieyverse.in/services/",
  "itemListElement": SERVICES.map((service, index) => ({
    "@type": "Offer",
    "position": index + 1,
    "itemOffered": {
      "@type": "Service",
      "name": service.title,
      "description": service.description,
      "provider": {
        "@id": "https://kieyverse.in/#organization"
      },
      "areaServed": {
        "@type": "Country",
        "name": "India"
      }
    }
  }))
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": FAQS.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

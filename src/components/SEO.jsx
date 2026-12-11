import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { servicesData } from "../data/servicesData";

const staticSeoConfig = {
  "/": {
    title: "Axiino Technologies | Custom Software & AI Development",
    description: "Axiino builds custom software, web and mobile applications, AI solutions and business automation for startups and growing businesses worldwide.",
    keywords: "Axiino Technologies, custom software development, web application development, mobile app development, AI solutions, business automation, full stack developers Chennai"
  },
  "/about": {
    title: "About Axiino Technologies | Elite IT Engineers & AI Architects in Chennai",
    description: "Meet the engineering leadership behind Axiino Technologies — Chennai's software engineering and AI architecture firm delivering future-ready platforms.",
    keywords: "about Axiino Technologies, software engineers Chennai, AI architects India, Axiino leadership, software development company Ramapuram"
  },
  "/services": {
    title: "Software Engineering & IT Services | Axiino Technologies Chennai",
    description: "Full-spectrum software engineering services: custom software, web applications, mobile apps, AI automation, SaaS products, and cloud infrastructure.",
    keywords: "custom software development, web app development, mobile app development, AI automation services, SaaS development, cloud infrastructure Chennai"
  },
  "/products": {
    title: "Enterprise Software Products Suite | Axiino Technologies",
    description: "Explore Axiino's proprietary enterprise software suite: Core HRMS, Secure EDMS, LMS, SRM, LIMS, and Clinical ISMS frameworks available for custom deployment.",
    keywords: "enterprise HRMS, EDMS document automation, enterprise LMS, SRM procurement system, LIMS lab management, clinical ISMS software"
  },
  "/works": {
    title: "Axiino Works | Client Software, AI & Web App Portfolio",
    description: "Explore live systems built by Axiino Technologies — SR Dollars and Builders, S2S Matrimony AI, Madir Intelligence, Axiino CRM, and UMSHIV Group.",
    keywords: "Axiino portfolio, SR Dollars and Builders, S2S Matrimony, Madir Intelligence, Axiino CRM, web development projects Chennai, software case studies"
  },
  "/contact": {
    title: "Contact Axiino Technologies | Hire Software Developers in Chennai",
    description: "Get in touch with Axiino Technologies in Ramapuram, Chennai. Discuss your web, mobile, AI, or software development needs. Free technical consultation.",
    keywords: "contact Axiino Technologies, hire web developers Chennai, software company contact Ramapuram, hire AI developers India, software development quote"
  },
  "/privacy": {
    title: "Privacy Policy | Axiino Technologies",
    description: "Axiino Technologies privacy policy detailing data protection, confidentiality, and security standards for clients and visitors.",
    keywords: "Axiino privacy policy, data protection, confidentiality"
  },
  "/terms": {
    title: "Terms & Conditions | Axiino Technologies",
    description: "Terms of service and project engagement guidelines for Axiino Technologies software development and consulting.",
    keywords: "Axiino terms and conditions, service agreement, intellectual property"
  }
};

const breadcrumbLabels = {
  "/about": "About Us",
  "/services": "Services",
  "/products": "Products",
  "/works": "Works",
  "/contact": "Contact",
  "/privacy": "Privacy Policy",
  "/terms": "Terms & Conditions"
};

export default function SEO() {
  const location = useLocation();

  useEffect(() => {
    let path = location.pathname;
    if (path.length > 1 && path.endsWith("/")) {
      path = path.slice(0, -1);
    }

    let config = staticSeoConfig[path];
    let currentService = null;

    // Check dynamic service path: /services/:slug
    if (!config && path.startsWith("/services/")) {
      const slug = path.replace("/services/", "");
      const service = servicesData[slug];
      if (service) {
        currentService = service;
        config = {
          title: service.metaTitle,
          description: service.metaDescription,
          keywords: `${service.title}, ${service.techStack.join(", ")}, Axiino Technologies`
        };
      }
    }

    const isNotFound = !config;

    // Fallback for 404
    if (isNotFound) {
      config = {
        title: "Page Not Found (404) | Axiino Technologies",
        description: "The requested page could not be found on Axiino Technologies. Explore our software development services and project portfolio.",
        keywords: "404, page not found, Axiino Technologies"
      };
    }

    // ── Update Document Title ──
    document.title = config.title;

    // Helper to upsert a <meta> tag
    const upsertMeta = (selector, attr, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        const [key, val] = attr.split("=");
        el.setAttribute(key, val.replace(/"/g, ""));
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };

    // ── Robots Directives (Prevent Soft-404 Indexing) ──
    const robotsContent = isNotFound
      ? "noindex, nofollow"
      : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";
    upsertMeta('meta[name="robots"]', 'name=robots', robotsContent);
    upsertMeta('meta[name="googlebot"]', 'name=googlebot', robotsContent);
    upsertMeta('meta[name="bingbot"]', 'name=bingbot', robotsContent);

    // ── Meta tags ──
    upsertMeta('meta[name="description"]', 'name=description', config.description);
    upsertMeta('meta[name="keywords"]', 'name=keywords', config.keywords);

    // ── Canonical URL ──
    const canonicalUrl = path === "/" ? "https://www.axiino.com/" : `https://www.axiino.com${path}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (isNotFound) {
      if (canonical) canonical.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", canonicalUrl);
    }

    // ── Open Graph ──
    upsertMeta('meta[property="og:title"]', 'property=og:title', config.title);
    upsertMeta('meta[property="og:description"]', 'property=og:description', config.description);
    upsertMeta('meta[property="og:url"]', 'property=og:url', isNotFound ? "https://www.axiino.com/" : canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property=og:image', 'https://www.axiino.com/logo.png');

    // ── Twitter Card ──
    upsertMeta('meta[name="twitter:url"]', 'name=twitter:url', isNotFound ? "https://www.axiino.com/" : canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'name=twitter:title', config.title);
    upsertMeta('meta[name="twitter:description"]', 'name=twitter:description', config.description);
    upsertMeta('meta[name="twitter:image"]', 'name=twitter:image', 'https://www.axiino.com/logo.png');

    // ── Keep Homepage FAQ Schema strictly scoped to "/" ──
    const homeFaqScript = document.getElementById("home-faq-schema");
    if (homeFaqScript) {
      if (path === "/") {
        homeFaqScript.type = "application/ld+json";
      } else {
        homeFaqScript.type = "text/plain";
      }
    }

    // ── Dynamic BreadcrumbList Schema per route ──
    const existingBreadcrumb = document.getElementById("breadcrumb-schema-ld");
    if (existingBreadcrumb) existingBreadcrumb.remove();

    if (!isNotFound) {
      const breadcrumbItems = [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.axiino.com/" }
      ];
      if (currentService) {
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://www.axiino.com/services"
        });
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 3,
          "name": currentService.shortTitle,
          "item": canonicalUrl
        });
      } else if (path !== "/" && breadcrumbLabels[path]) {
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 2,
          "name": breadcrumbLabels[path],
          "item": canonicalUrl
        });
      }

      const breadcrumbScript = document.createElement("script");
      breadcrumbScript.type = "application/ld+json";
      breadcrumbScript.id = "breadcrumb-schema-ld";
      breadcrumbScript.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbItems
      }, null, 2);
      document.head.appendChild(breadcrumbScript);
    }

    // ── Dynamic Schema per route ──
    const existingPageSchema = document.getElementById("page-schema-ld");
    if (existingPageSchema) existingPageSchema.remove();

    let pageSchema = null;

    if (path === "/about") {
      pageSchema = {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "url": "https://www.axiino.com/about",
        "name": "About Axiino Technologies",
        "description": "Learn about Axiino Technologies — software engineering and AI solutions company based in Ramapuram, Chennai.",
        "mainEntity": {
          "@type": "Organization",
          "name": "Axiino Technologies",
          "url": "https://www.axiino.com",
          "foundingDate": "2024",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Flat No. 27, 1st Street, Kothari Nagar, Annai Sathya Nagar Main Road, Ramapuram",
            "addressLocality": "Chennai",
            "addressRegion": "Tamil Nadu",
            "postalCode": "600089",
            "addressCountry": "IN"
          }
        }
      };
    } else if (path === "/contact") {
      pageSchema = {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "url": "https://www.axiino.com/contact",
        "name": "Contact Axiino Technologies",
        "description": "Contact Axiino Technologies for custom software development, web applications, and AI consulting.",
        "mainEntity": {
          "@type": "Organization",
          "name": "Axiino Technologies",
          "telephone": "+919361395699",
          "email": "axiino237@gmail.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Flat No. 27, 1st Street, Kothari Nagar, Annai Sathya Nagar Main Road, Ramapuram",
            "addressLocality": "Chennai",
            "addressRegion": "Tamil Nadu",
            "postalCode": "600089",
            "addressCountry": "IN"
          }
        }
      };
    } else if (path === "/works") {
      pageSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "url": "https://www.axiino.com/works",
        "name": "Axiino Technologies Portfolio",
        "description": "Completed software engineering, AI platform, and web application projects by Axiino Technologies.",
        "mainEntity": {
          "@type": "ItemList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "SR Dollars and Builders", "url": "https://srdollarsandbuilders.com/" },
            { "@type": "ListItem", "position": 2, "name": "S2S Matrimony", "url": "https://s2smatrimony.com/" },
            { "@type": "ListItem", "position": 3, "name": "Madir Intelligence", "url": "https://madirintel.com/" },
            { "@type": "ListItem", "position": 4, "name": "Axiino CRM", "url": "https://crm.axiino.com/" },
            { "@type": "ListItem", "position": 5, "name": "UMSHIV Group", "url": "https://www.umshiv.com/" },
            { "@type": "ListItem", "position": 6, "name": "Creativix Agency", "url": "https://creativix-eight.vercel.app/" },
            { "@type": "ListItem", "position": 7, "name": "The First Step Solutions", "url": "https://www.thefirststepsolutions.com/" }
          ]
        }
      };
    } else if (path === "/products") {
      pageSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "url": "https://www.axiino.com/products",
        "name": "Axiino Technologies Enterprise Products Suite",
        "description": "Enterprise frameworks and software products built by Axiino Technologies."
      };
    } else if (currentService) {
      const s = currentService;
      const schemas = [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          "name": s.title,
          "serviceType": s.shortTitle,
          "description": s.metaDescription,
          "url": canonicalUrl,
          "provider": {
            "@type": "Organization",
            "name": "Axiino Technologies",
            "url": "https://www.axiino.com",
            "logo": "https://www.axiino.com/logo.png"
          },
          "areaServed": {
            "@type": "Country",
            "name": "Worldwide"
          }
        }
      ];
      if (Array.isArray(s.faqs) && s.faqs.length > 0) {
        schemas.push({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": s.faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        });
      }
      pageSchema = schemas;
    }

    if (pageSchema) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "page-schema-ld";
      script.text = JSON.stringify(pageSchema, null, 2);
      document.head.appendChild(script);
    }

  }, [location]);

  return null;
}

import { useEffect } from "react";
import { projects, site } from "@/content/site";

const SITE_URL = "https://ibrahimkhalil-portfolio.vercel.app";
const OG_IMAGE_URL = "https://ibrahimkhalil-portfolio.vercel.app/og-preview.png";
const SITE_NAME = "Ibrahim Atoyebi K.";
const SEO_TITLE = "Ibrahim Atoyebi K. | Software Engineer, Full-Stack Developer & Security Researcher";
const SEO_DESCRIPTION =
  "Security-first web applications, FastAPI backends, and Next.js interfaces built for production by Ibrahim Atoyebi K., Cyber Security undergraduate at Ladoke Akintola University of Technology (LAUTECH).";

const SEO = () => {
  useEffect(() => {
    document.title = SEO_TITLE;
    document.documentElement.lang = "en";

    const setMeta = (selector: string, attrs: Record<string, string>) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        Object.entries(attrs).forEach(([key, value]) => element?.setAttribute(key, value));
        document.head.appendChild(element);
      } else {
        Object.entries(attrs).forEach(([key, value]) => element?.setAttribute(key, value));
      }
    };

    setMeta('meta[name="description"]', { name: "description", content: SEO_DESCRIPTION });
    setMeta('meta[name="author"]', { name: "author", content: SITE_NAME });
    setMeta('meta[name="theme-color"]', { name: "theme-color", content: "#07090b" });

    setMeta('meta[property="og:type"]', { property: "og:type", content: "website" });
    setMeta('meta[property="og:site_name"]', { property: "og:site_name", content: SITE_NAME });
    setMeta('meta[property="og:url"]', { property: "og:url", content: SITE_URL });
    setMeta('meta[property="og:title"]', { property: "og:title", content: SEO_TITLE });
    setMeta('meta[property="og:description"]', { property: "og:description", content: SEO_DESCRIPTION });
    setMeta('meta[property="og:image"]', { property: "og:image", content: OG_IMAGE_URL });
    setMeta('meta[property="og:image:secure_url"]', { property: "og:image:secure_url", content: OG_IMAGE_URL });
    setMeta('meta[property="og:image:type"]', { property: "og:image:type", content: "image/png" });
    setMeta('meta[property="og:image:width"]', { property: "og:image:width", content: "1200" });
    setMeta('meta[property="og:image:height"]', { property: "og:image:height", content: "630" });

    setMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
    setMeta('meta[name="twitter:title"]', { name: "twitter:title", content: SEO_TITLE });
    setMeta('meta[name="twitter:description"]', { name: "twitter:description", content: SEO_DESCRIPTION });
    setMeta('meta[name="twitter:image"]', { name: "twitter:image", content: OG_IMAGE_URL });

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = SITE_URL;

    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          name: SITE_NAME,
          alternateName: site.owner,
          jobTitle: site.role,
          email: `mailto:${site.email}`,
          url: SITE_URL,
          image: OG_IMAGE_URL,
          affiliation: {
            "@type": "CollegeOrUniversity",
            name: "Ladoke Akintola University of Technology (LAUTECH)",
          },
          worksFor: { "@type": "Organization", name: SITE_NAME },
          sameAs: [site.github, site.linkedin].filter(Boolean),
        },
        { "@type": "WebSite", name: SITE_NAME, url: SITE_URL, description: SEO_DESCRIPTION },
        {
          "@type": "ItemList",
          name: "Selected portfolio projects",
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "CreativeWork",
              name: project.title,
              description: project.summary,
              keywords: project.tech.join(", "),
            },
          })),
        },
      ],
    });
    document.head.appendChild(schema);
    return () => schema.remove();
  }, []);

  return null;
};

export default SEO;

import { useEffect } from "react";
import { projects, site } from "@/content/site";

const SEO = () => {
  useEffect(() => {
    const title = `${site.brand} | ${site.role}`;
    const description = `${site.owner} is a ${site.role} and Cyber Security undergraduate at Ladoke Akintola University of Technology (LAUTECH). ${site.tagline}`;
    const url = window.location.origin;
    document.title = title;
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

    setMeta('meta[name="description"]', { name: "description", content: description });
    setMeta('meta[name="author"]', { name: "author", content: `${site.owner}, ${site.brand}` });
    setMeta('meta[name="theme-color"]', { name: "theme-color", content: "#09090B" });
    setMeta('meta[property="og:title"]', { property: "og:title", content: title });
    setMeta('meta[property="og:description"]', { property: "og:description", content: description });
    setMeta('meta[property="og:type"]', { property: "og:type", content: "website" });
    setMeta('meta[property="og:url"]', { property: "og:url", content: url });
    setMeta('meta[property="og:site_name"]', { property: "og:site_name", content: site.brand });
    setMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary" });
    setMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
    setMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = url;

    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          name: site.owner,
          jobTitle: site.role,
          email: `mailto:${site.email}`,
          url,
          affiliation: { "@type": "CollegeOrUniversity", name: "Ladoke Akintola University of Technology (LAUTECH)" },
          worksFor: { "@type": "Organization", name: site.brand },
          sameAs: [site.github, site.linkedin].filter(Boolean),
        },
        { "@type": "WebSite", name: site.brand, url, description },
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

export const sitedata = {
  title: "Caleb Ephrem",
  description:
    "A hobbyist, independant, full-stack developer based in Ethiopia.",
  author: {
    first: "Caleb",
    last: "Ephrem",
    full: "Caleb Ephrem",
  },
  links: {
    github: "https://github.com/calebephrem",
    twitter: "https://twitter.com/calebephrem",
    email: "calebephrem@proton.me",
  },
  url: "https://caleb.is-a.dev",
  get webmention() {
    return `https://webmention.io/${new URL(this.url).hostname}/webmention`;
  },
  license:
    "https://raw.githubusercontent.com/calebephrem/website/refs/heads/main/LICENSE",
};

export const metadata = {
  og: {
    locale: "en_US",
    url: sitedata.url,
    siteName: sitedata.title,
    title: sitedata.title,
    description: sitedata.description,
    image: {
      url: "/banner.png",
      width: 1200,
      height: 630,
      alt: "Banner",
    },
  },

  twitter: {
    card: "summary_large_image",
    title: sitedata.title,
    description: sitedata.description,
    image: "/banner.png",
  },

  robots: {
    index: true,
    googleBot: {
      index: true,
    },
  },

  alternates: {
    rss: "/rss.xml",
  },

  verification: {
    google: "f4SeOxUQ_1aIA-WkAI3UDdzhjLx35I6FKYNWUJueqrU",
  },
};

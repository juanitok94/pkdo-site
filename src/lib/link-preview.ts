import type { Metadata } from "next";

/**
 * Link preview (Open Graph + Twitter card) settings shared by every page.
 * Images are 1200x630 PNGs in public/og/, with the key content kept inside
 * the centre square so Instagram's square crop and iMessage both read well.
 */
export const SITE_URL = "https://peachykeandev.com";
export const SITE_NAME = "Peachy Kean DevOps LLC";

export const PREVIEW_IMAGES = {
  home: {
    url: `${SITE_URL}/og/home.png`,
    alt: "Peachy Kean DevOps: digital loyalty and data for local shops, Asheville NC",
  },
  products: {
    url: `${SITE_URL}/og/products.png`,
    alt: "Peachy Kean DevOps: loyalty, analytics and map apps for local shops",
  },
  loyalty: {
    url: `${SITE_URL}/og/loyalty.png`,
    alt: "Brew Loyalty digital punch card: free for 28 days, then $19 a month",
  },
} as const;

type PreviewOptions = {
  title: string;
  description: string;
  path: string;
  image: keyof typeof PREVIEW_IMAGES;
};

export function linkPreview({
  title,
  description,
  path,
  image,
}: PreviewOptions): Pick<Metadata, "openGraph" | "twitter"> {
  const img = PREVIEW_IMAGES[image];
  return {
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [{ url: img.url, width: 1200, height: 630, alt: img.alt, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: img.url, alt: img.alt }],
    },
  };
}

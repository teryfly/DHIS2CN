interface MetaTagsOptions {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: string;
  keywords?: string;
}

export function generateMetaTags(options: MetaTagsOptions) {
  const {
    title,
    description,
    image = '/assets/images/og-image.jpg',
    url = 'http://www.dhis2.cn',
    type = 'website',
    keywords = 'DHIS2, 数据平台, 医疗健康, 数据管理, 敏捷开发',
  } = options;

  return {
    title,
    description,
    keywords,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogUrl: url,
    ogType: type,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  };
}

export function generateOpenGraph(options: MetaTagsOptions) {
  const meta = generateMetaTags(options);
  
  return [
    { property: 'og:title', content: meta.ogTitle },
    { property: 'og:description', content: meta.ogDescription },
    { property: 'og:image', content: meta.ogImage },
    { property: 'og:url', content: meta.ogUrl },
    { property: 'og:type', content: meta.ogType },
    { name: 'twitter:card', content: meta.twitterCard },
    { name: 'twitter:title', content: meta.twitterTitle },
    { name: 'twitter:description', content: meta.twitterDescription },
    { name: 'twitter:image', content: meta.twitterImage },
  ];
}
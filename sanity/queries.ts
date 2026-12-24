import {defineQuery} from 'next-sanity'

/** Inner projection for portable-text blocks (links). */
const ptInner = `
  ...,
  markDefs[]{
    ...,
    _type == "link" => {
      href,
      openInNewTab
    }
  }
`

/** `field` must be an array of blocks or null — coalesce avoids GROQ errors on null. */
const ptArray = <const Field extends string>(field: Field) =>
  `coalesce(${field}, [])[]{${ptInner}}` as const

export const HOMEPAGE_QUERY = defineQuery(`*[_type == "homePage"][0]{
  heroKicker,
  "heroHeadline": ${ptArray('heroHeadline')},
  "heroSubheadline": ${ptArray('heroSubheadline')},
  heroImage { ..., "asset": asset-> },
  heroCtaLabel,
  heroCtaSubtext,
  marqueeItems,
  "sledHeadline": ${ptArray('sledHeadline')},
  sledEyebrow,
  "sledSubheadline": ${ptArray('sledSubheadline')},
  sledFromTitle,
  "sledFromItems": coalesce(sledFromItems, [])[]{
    ...,
    "text": ${ptArray('text')}
  },
  sledToTitle,
  "sledToItems": coalesce(sledToItems, [])[]{
    ...,
    "text": ${ptArray('text')}
  },
  sledCtaLabel,
  meetTrainerKicker,
  meetTrainerImage { ..., "asset": asset-> },
  "meetTrainerCards": coalesce(meetTrainerCards, [])[]{
    _key,
    label,
    "body": ${ptArray('body')}
  },
  "meetTrainerQuote": ${ptArray('meetTrainerQuote')},
  meetTrainerCtaLabel,
  meetTrainerCtaUrl,
  offeringEyebrow,
  "offeringTitle": ${ptArray('offeringTitle')},
  "offeringLead": ${ptArray('offeringLead')},
  offeringFeatures[]{ _key, title, "description": ${ptArray('description')} },
  offeringAppKicker,
  offeringAppTitle,
  "offeringAppDescription": ${ptArray('offeringAppDescription')},
  offeringAppScreens[] {
    _key,
    caption,
    image { ..., "asset": asset-> }
  },
  offeringAppImage { ..., "asset": asset-> },
  offeringImages[] { ..., "asset": asset-> },
  offeringCtaLabel,
  inPersonEyebrow,
  "inPersonTitle": ${ptArray('inPersonTitle')},
  "inPersonIntro": ${ptArray('inPersonIntro')},
  presentielCards[]{ _key, title, "description": ${ptArray('description')}, iconName },
  "locationQuote": ${ptArray('locationQuote')},
  inPersonLocEyebrow,
  inPersonLocVenue,
  inPersonLocStreet,
  inPersonLocCityLine,
  reviewsEyebrow,
  "reviewsTitle": ${ptArray('reviewsTitle')},
  reviewsHeadline,
  testimonialVideos[]{
    _key,
    reviewerName,
    reviewerRole,
    video { asset->{ url } },
    poster { ..., "asset": asset-> },
  },
  reviewsList[]{ _key, name, rating, excerpt },
  forYouEyebrow,
  "forYouTitle": ${ptArray('forYouTitle')},
  forYouHeadline,
  forYouImage { ..., "asset": asset-> },
  forYouYesTitle,
  forYouYesItems,
  forYouNoTitle,
  forYouNoItems,
  "forYouFooter": ${ptArray('forYouFooter')},
  forYouCtaLabel,
  afterCallEyebrow,
  "afterCallHeadline": ${ptArray('afterCallHeadline')},
  "afterCallIntro": ${ptArray('afterCallIntro')},
  afterCallSteps[]{
    _key,
    title,
    "description": ${ptArray('description')}
  },
  afterCallItems,
  afterCallCtaLabel,
  purpleCtaEyebrow,
  "purpleCtaHeadline": ${ptArray('purpleCtaHeadline')},
  purpleCtaButtonLabel,
  purpleCtaFooter,
  faqEyebrow,
  "faqHeadline": ${ptArray('faqHeadline')},
  "faqSubheadline": ${ptArray('faqSubheadline')},
  collaboratorsHeadline,
  collaboratorsIntro
}`)

export const COLLABORATORS_QUERY = defineQuery(`*[_type == "collaborator"]|order(featured desc, order asc, name asc){
  _id,
  name,
  description,
  logo { ..., "asset": asset-> },
  website,
  featured,
  order
}`)

export const FAQS_QUERY = defineQuery(`*[_type == "faq"] | order(order asc){
  _id,
  question,
  answer,
  order
}`)

export const SITE_SETTINGS_QUERY = defineQuery(`*[_type == "siteSettings"][0]{
  contactEmail,
  instagramUrl,
  metaTitle,
  metaDescription,
  accentItalicColor,
  quoteItalicColor,
  favicon { ..., "asset": asset-> },
  ogImage { ..., "asset": asset-> }
}`)

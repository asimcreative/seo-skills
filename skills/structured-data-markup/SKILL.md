---
name: structured-data-markup
description: Adds and checks schema.org structured data in JSON-LD for common page types such as Article, Product, Organization, BreadcrumbList and LocalBusiness, matching what is visible on the page and the search engine's current rich result rules, then validates it. Use when someone asks to "add schema markup", "JSON-LD for my product page", "fix structured data errors in Search Console", "rich snippets", "review stars in Google", or the Rich Results Test reports an invalid item.
license: MIT
---

# Schema Markup and JSON-LD Structured Data for SEO

Structured data describes a page's content in a format machines read without guessing: this is a product, this is its price, this is the author. It can make a page eligible for rich results such as product details or breadcrumbs, and it helps the search engine understand entities. It does not guarantee any rich result, and it is not a ranking shortcut.

## Ground rules

- **Mark up only what is visible on the page.** A price, rating or FAQ in the markup that a visitor cannot see breaks the search engine's guidelines and can lead to a manual action.
- **Use JSON-LD** in a `script` tag where possible. Google recommends it, it is easy to maintain, and it does not tangle with the HTML.
- **Rich result rules change.** Which types get a special display, and for which sites, has changed several times. Some types (FAQ and HowTo among them) have been narrowed or retired for most sites. Before promising a rich result, check the current search gallery in the search engine's developer docs and tell the user what you found.
- **Required and recommended properties** come from the search engine's docs for each feature, not only from schema.org, which defines many more properties than any engine uses.

## Order of work

1. Identify the page type and the one main entity: an article, a product, a business, a recipe, an event.
2. Check what markup exists already. Themes and plugins often output their own, and duplicates or conflicts are common. View the page source and run the Rich Results Test.
3. Choose the types and properties from the current docs.
4. Fill values from the page's real content, ideally from the same data the template uses, so markup and page never drift apart.
5. Validate: the Rich Results Test for features the search engine supports, and the Schema Markup Validator for general schema.org correctness.
6. Deploy to one page or template, inspect a live URL, then roll out.
7. Watch the Enhancements reports in Search Console for errors and warnings over the next weeks.

## Example: article

Replace every value with real data from the page.

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "How to Write a Freelance Invoice",
  "datePublished": "2026-03-02",
  "dateModified": "2026-06-18",
  "author": {
    "@type": "Person",
    "name": "Sara Example",
    "url": "https://example.com/about/sara/"
  },
  "image": ["https://example.com/images/invoice-guide.jpg"],
  "publisher": {
    "@type": "Organization",
    "name": "Example Studio",
    "logo": { "@type": "ImageObject", "url": "https://example.com/logo.png" }
  }
}
```

## Example: product with an offer

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Gooseneck Pour Over Kettle 1L",
  "image": ["https://example.com/images/kettle.jpg"],
  "description": "Stainless steel kettle with a thin spout for controlled pouring.",
  "sku": "KET-100",
  "brand": { "@type": "Brand", "name": "Example Brew" },
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/shop/kettle/",
    "priceCurrency": "USD",
    "price": "39.00",
    "availability": "https://schema.org/InStock"
  }
}
```

Add `aggregateRating` or `review` only when real reviews from customers are shown on the page, and keep the numbers in the markup equal to the numbers shown. Google's review snippet rules exclude self-serving reviews, meaning reviews a business publishes about itself in LocalBusiness or Organization markup, including reviews it collected and embedded on its own site; check the current review snippet guidelines before adding stars.

## Example: breadcrumbs

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Shop", "item": "https://example.com/shop/" },
    { "@type": "ListItem", "position": 2, "name": "Kettles", "item": "https://example.com/shop/kettles/" },
    { "@type": "ListItem", "position": 3, "name": "Gooseneck Pour Over Kettle 1L" }
  ]
}
```

## Frequent errors

- Prices without a currency, dates that are not in ISO 8601 format, relative image URLs.
- Markup left on a page after the product went out of stock or the event passed, still claiming otherwise.
- Two plugins each adding Product or Organization markup with different values.
- An Organization or LocalBusiness block copied onto every page with wrong details. Keep business details in one place and make sure they match what the site shows.
- Treating a warning as an error. Warnings mean a recommended property is missing; the item can still be valid.

## Change control

Markup is usually added through a theme, plugin or template that affects many pages. Show the user the planned markup and where it will go, test on one page, and get approval before rolling it out. Do not add review, rating or price data the user has not confirmed is accurate and shown on the page.

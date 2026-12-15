# Nyein Marketing

The website for **Nyein Marketing**, my freelance digital marketing practice in Dubai. It's a portfolio and services site covering SEO, social media, content, paid ads and email marketing, with case studies, reviews, an FAQ and a contact page.

Live site: **https://nyeinyadanarsoe.com**

Built with [Astro](https://astro.build) and [Tailwind CSS v4](https://tailwindcss.com). It's a fast static site with no client-side JavaScript. It's also SEO- and AEO-optimised and meets WCAG 2.1 AA accessibility.

---

## Run it locally

You need **Node.js 22 or newer** (https://nodejs.org).

```bash
npm install      # install dependencies (first time only)
npm run dev      # start a local preview at http://localhost:4321
```

The preview reloads automatically when you save a file.

## Build it

```bash
npm run build    # creates the finished website in the dist/ folder
npm run preview  # check the built site locally before publishing
```

## How it's deployed (GitHub Pages)

The site is hosted on **GitHub Pages** and updates itself every time changes are pushed to the `main` branch:

1. Edit the site on your computer and check it with `npm run dev`.
2. Commit the changes and push them to GitHub. You can use GitHub Desktop for this.
3. A GitHub Actions workflow (`.github/workflows/deploy.yml`) runs `npm run build` and publishes the `dist/` folder.
4. After about 1–2 minutes, the live site shows the changes. You can watch progress in the repo's **Actions** tab.

One-time setup:

- In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
- Add the workflow file `.github/workflows/deploy.yml`, using the official `withastro/action` workflow from the [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/).
- To use the custom domain `nyeinyadanarsoe.com`, enter it under **Settings → Pages → Custom domain**, and add the DNS records GitHub shows you with your domain provider. With a custom domain, `astro.config.mjs` needs no `base` setting.

## မြန်မာလို အကျဉ်းချုပ်

1. Node.js 22 (သို့) အထက်ကို install လုပ်ပါ။
2. Terminal ထဲမှာ `npm install` ပြီးရင် `npm run dev` ရိုက်ပြီး http://localhost:4321 ကိုဖွင့်ကြည့်ပါ။
3. ပြင်ပြီးရင် GitHub Desktop မှာ **Commit** → **Push** လုပ်ပါ။ GitHub Pages က site ကို အလိုအလျောက် update လုပ်ပေးပါတယ်။
4. ဆက်သွယ်ရန်အချက်အလက်တွေက `src/data/site.ts` ထဲမှာ၊ ဝန်ဆောင်မှုစာသားနဲ့ FAQ တွေက `src/data/services.ts` ထဲမှာ ရှိပါတယ်။ အရောင်နဲ့ font တွေကိုတော့ `src/styles/global.css` မှာ ပြင်ပါ။

---

## Main folders and files

```
astro.config.mjs        Site URL, sitemap, Tailwind setup
package.json            Scripts (dev, build, preview) and dependencies
public/                 Files copied as-is: images, video, favicons, robots.txt, llms.txt
  images/               Logo, photos, OpenGraph image
  videos/               Hero background video
src/pages/              One file per page (the file path = the URL)
  index.astro           Home page
  services/             Services overview + one page per service
  about.astro, contact.astro, 404.astro
src/components/         Reusable parts: Header, Footer, SEO, FAQ, CTA, ServiceCard…
src/layouts/            BaseLayout.astro, the shared page wrapper
src/data/site.ts        Business info (name, email, phone, social links): edit once, updates everywhere
src/data/services.ts    Service page content and FAQs
src/lib/schema.ts       JSON-LD structured data for search engines
src/styles/global.css   Brand colours, fonts, utilities
```

## Pages

| Page | URL | File |
|---|---|---|
| Home | `/` | `src/pages/index.astro` |
| Services | `/services` | `src/pages/services/index.astro` |
| Digital Marketing | `/services/digital-marketing` | `src/pages/services/digital-marketing.astro` |
| Email Marketing | `/services/email-marketing` | `src/pages/services/email-marketing.astro` |
| SEO | `/services/seo` | `src/pages/services/seo.astro` |
| About | `/about` | `src/pages/about.astro` |
| Contact | `/contact` | `src/pages/contact.astro` |
| 404 | — | `src/pages/404.astro` |

## Before going live

- **Contact form:** static sites have no server. In `src/pages/contact.astro`, replace `FORM_ACTION` with a Formspree or Web3Forms endpoint. Right now the form opens the visitor's email app.
- Replace the placeholder phone number in `src/data/site.ts`.
- Submit `https://nyeinyadanarsoe.com/sitemap-index.xml` to Google Search Console.

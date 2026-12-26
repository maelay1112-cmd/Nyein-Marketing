# NYEIN: Hotel & Hospitality SEO Portfolio

Astro, Tailwind CSS, TypeScript နဲ့ ရေးထားတဲ့ website ဖြစ်ပါတယ်။

## ကွန်ပျူတာမှာ ဖွင့်ကြည့်ရန်

Node.js 22.12 သို့မဟုတ် အထက် လိုပါတယ်။

```bash
npm install
npm run dev
```

ပြီးရင် http://localhost:4321 ကို ဖွင့်ပါ။ `npm run build` က အမှားစစ်ပြီး `dist/` ထဲ ထုတ်ပေးပါတယ်။

## မတင်ခင် ဖြည့်ရန်

| ဘာ | ဘယ်မှာ |
| --- | --- |
| Email | `.env` နဲ့ Vercel ထဲ `PUBLIC_CONTACT_EMAIL` |
| WhatsApp | `src/data/site.ts` ထဲ `whatsapp` (ဂဏန်းသာ၊ ဥပမာ `9715XXXXXXXX`) |
| LinkedIn | `src/data/site.ts` ထဲ `linkedin` |
| Contact form | `src/data/site.ts` ထဲ `formEndpoint` (Formspree စတဲ့ URL) |
| Search Console | `PUBLIC_GSC_VERIFICATION` |
| Google Analytics 4 | `PUBLIC_GA4_ID` |

`.env.example` ကို `.env` လို့ ကူးပြီး တန်ဖိုးတွေ ဖြည့်ပါ။ Vercel မှာ Settings > Environment Variables ထဲ ထည့်ပြီး redeploy လုပ်ပါ။
မဖြည့်ရသေးတဲ့ ဆက်သွယ်ရန်လင့်ခ်တွေက live site မှာ မပေါ်ပါဘူး။ Email ရော form endpoint ရော မရှိရင် form က မပို့နိုင်ပါဘူး။

`TOOLS` စာရင်း (`src/data/site.ts`) ထဲက ကိုယ်တကယ်မသုံးတဲ့ tool ကို ဖျက်ပါ။

## Project အစစ် ထည့်ရန်

1. `src/content/portfolio/_client-template.md` ကို ကူးပြီး နာမည်အသစ်ပေးပါ (ရှေ့က `_` ကို ဖြုတ်ပါ)။ ဖိုင်နာမည်က URL ဖြစ်ပါတယ်။
2. Screenshot တွေကို `src/assets/portfolio/`၊ PDF report တွေကို `public/reports/` ထဲ ထည့်ပါ။
3. မလိုတဲ့ `screenshots`, `report`, `results` လိုင်းတွေကို ဖျက်ပါ။
4. Client ခွင့်ပြုချက်ရမှ နာမည်ထည့်ပါ။

`status: sample` ဖြစ်နေရင် "Sample project" တံဆိပ် ပေါ်ပြီး results ထည့်လို့ မရပါဘူး။ Client project ထည့်ပြီးရင် `src/pages/portfolio/index.astro` နဲ့ `src/pages/index.astro` ထဲက "sample projects" စာသားကိုလည်း ပြင်ပါ။

## Blog ဆောင်းပါး ထည့်ရန်

`src/content/blog/_template.md` ကို ကူး၊ နာမည်ပြောင်း၊ ရေးပြီးရင် `draft: false` ပြောင်းပါ။ Metadata, Article schema, sitemap တွေ အလိုအလျောက် ထွက်ပါတယ်။

## တခြားနေရာများ

- Services စာသား: `src/data/services.ts`
- အရောင်နဲ့ font: `src/styles/global.css`
- Schema: `src/lib/schema.ts`
- URL အဟောင်း redirect: `vercel.json`

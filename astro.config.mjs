import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
export default defineConfig({
  site: 'https://faasss.github.io',
  base: '/quote-follow-up-docs',
  integrations: [starlight({
    title: 'Freelancer Quote Follow-Up',
    sidebar: [
      { label: 'Writing a quote', slug: 'writing-a-quote' },
      { label: 'Sending an invoice', slug: 'sending-an-invoice' },
      { label: 'Follow-up rhythm', slug: 'follow-up-rhythm' },
      { label: 'Calculator', slug: 'calculator' },
      { label: 'Resources', slug: 'resources' },
    ],
  })],
});

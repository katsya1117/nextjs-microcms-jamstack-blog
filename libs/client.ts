import { createClient } from 'microcms-js-sdk';

export const client = createClient({
  serviceDomain: 'kty-blog-nextjs', 
  apiKey: process.env.API_KEY ?? (() => { throw new Error('API_KEY is not set in environment variables'); })(), // Ensure to set your API key in environment variables
});
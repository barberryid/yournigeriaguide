import { readdir } from 'node:fs/promises';
import sharp from 'sharp';
import { photo } from '../../lib/photos';
import type { APIRoute } from 'astro';

export async function getStaticPaths() {
  const files = await readdir('public/images', { recursive: true });
  const paths = [];
  for (const path of files) {
    const file = path.replaceAll('\\', '/');
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
    if (/^(og\/|hero\/hero\.jpg|services\/visa\.jpg)|-poster\.jpg$/.test(file)) continue;
    const src = '/images/' + file;
    for (const { file, width } of (await photo(src)).variants) {
      paths.push({ params: { file }, props: { src, width } });
    }
  }
  return paths;
}

export const GET: APIRoute = async ({ props: { src, width } }) => {
  const bytes = await sharp('public' + src)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 81 })
    .toBuffer();
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/webp' } });
};

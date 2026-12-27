import sharp from 'sharp';

// Keep existing public URLs working. The static photo route builds the same
// candidates that Photo and the hero preload offer to the browser.
export async function photo(src: string) {
  const { width, height } = await sharp('public' + src).metadata();
  if (!width || !height) throw new Error('No dimensions for ' + src);
  const sizes = src.startsWith('/images/reviews/') ? [96, 144]
    : src.startsWith('/images/hero/') ? [800, 1200, 1600, 1920]
    : [480, 800, 1200];
  const variants = [...new Set(sizes.map(size => Math.min(size, width)))]
    .filter((w, i, widths) => !widths[i + 1] || widths[i + 1] > w * 1.1)
    .map(w => ({
      width: w,
      file: src.slice('/images/'.length).replace(/\.[^.]+$/, '-' + w + '.webp'),
    }));
  const largest = variants[variants.length - 1];
  return {
    variants,
    src: '/photos/' + largest.file,
    srcset: variants.map(v => '/photos/' + v.file + ' ' + v.width + 'w').join(', '),
    width: largest.width,
    height: Math.round(height * largest.width / width),
  };
}

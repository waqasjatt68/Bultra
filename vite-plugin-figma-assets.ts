import path from 'path';
import fs from 'fs';

/**
 * Vite plugin to resolve figma:asset/ imports.
 * - If the image exists in public/figma-assets/, it uses the local file
 * - Otherwise falls back to placeholder URLs so the app still runs
 *
 * To restore your images: Export them from Figma and place in public/figma-assets/
 * with the original filenames (e.g. 6424b0d14893954b1bbf127484daab7d652e2e3f.png)
 */
export function figmaAssetPlugin() {
  const assetsDir = path.resolve(process.cwd(), 'public/figma-assets');
  const virtualPrefix = '\0figma:asset:';

  return {
    name: 'vite-plugin-figma-assets',
    enforce: 'pre',
    resolveId(id: string) {
      if (id.startsWith('figma:asset/')) {
        return virtualPrefix + id;
      }
    },
    load(id: string) {
      if (id.startsWith(virtualPrefix)) {
        const assetPath = id.slice(virtualPrefix.length).replace('figma:asset/', '');
        const filename = assetPath.split('/').pop() || assetPath;
        const localPath = path.join(assetsDir, filename);

        if (fs.existsSync(localPath)) {
          return `export default "/figma-assets/${filename}"`;
        }

        // Fallback placeholders when local assets don't exist
        const isAvatar = filename.includes('6424b0d1');
        const placeholder = isAvatar
          ? 'https://api.dicebear.com/7.x/avataaars/svg?seed=user&backgroundColor=2E90FA'
          : 'https://placehold.co/80x80/2E90FA/white?text=Chart';

        return `export default ${JSON.stringify(placeholder)}`;
      }
    },
  };
}

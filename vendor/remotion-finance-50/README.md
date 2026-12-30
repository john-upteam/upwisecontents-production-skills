# Remotion Finance 50 Assets

Ready-to-use library of 50 reusable React/TSX components (HTML & SVG) for Remotion finance and economy videos.

## Usage in Remotion

Copy the `src/` folder into your Remotion project, then import any component by ID (`01` to `50`) via `ASSET_REGISTRY`:

```tsx
import {ASSET_REGISTRY} from './registry/assetRegistry';

const Comp = ASSET_REGISTRY['19'];
return <Comp badge="EKONOMI HARIAN" title="Rp100.000 Cepat Habis?" />;
```

## Palette Tokens (`src/theme/tokens.ts`)
- Navy: `#1F3552`
- Royal Blue: `#2c3c80`
- Warm Gold: `#D99B52`
- Earth Brown: `#6E472B`
- Soft Cream: `#F2DEC4`
- Sage Green: `#6B7A5A`

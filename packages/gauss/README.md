# Gauss

Gauss is the design system used by the RKR web and admin applications. It
provides shared React components, including atoms, molecules, and organisms.

Import components using the `@rkr/gauss` workspace package, for example:

```tsx
import Button from '@rkr/gauss/components/atoms/button'
```

Gauss does not require Next.js. Its image and link components render native
HTML by default. To use framework-specific images, navigation, and the current
pathname, wrap the application in `GaussProvider` from
`@rkr/gauss/integration` and supply `image`, `link`, and `pathname` props. The
web and admin apps provide examples using Next.js adapters.

Styles use CSS Modules and CSS custom properties. Consumers need a build tool
that supports CSS Modules and must provide the theme variables, including
`--background-*`, `--text-color-*`, `--color-*`, `--badge-*`, `--font-size-*`,
and `--font-weight-*`. See the [web theme](../../apps/web/theme) and
[global styles](../../apps/web/app/globals.css) for the current definitions.
React, React DOM, and TanStack Query are peer dependencies.

The package still contains some RKR-specific UI and data logic; separating
that application code from reusable design-system components is ongoing.

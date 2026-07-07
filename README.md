# GSFleet UI

A Vue component library for GSFleet design system. (Name to be decided later)

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
yarn
```

### Compile and Hot-Reload for Development

```sh
yarn dev
```

### Type-Check, Compile and Minify for Production

```sh
yarn build
```

## Adding an Icon

1. Export the icon from Figma at a `0 0 24 24` viewBox (use `0 0 16 16` only if the icon is natively drawn that small — never leave the raw Figma canvas offset in `viewBox`).
2. Save it as a new SFC under `src/components/icons/` (or `src/components/icons/themeIcons/` for icons that read color via CSS custom properties instead of `currentColor`), named `Icon<Name>.vue`:
   ```vue
   <template>
     <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
       <path d="..." fill="currentColor" />
     </svg>
   </template>
   ```
   Do not add `width`/`height` attributes — `Icon.vue` controls sizing.
3. Register it in both `iconMap` and `iconCategories` in `src/components/icons.ts`. If a name is already used in another folder (e.g. a driver-status icon and an asset icon with the same concept), give the file a distinguishing name — don't rely solely on the import alias to disambiguate.
4. Run `yarn format` and `yarn type-check` before committing.

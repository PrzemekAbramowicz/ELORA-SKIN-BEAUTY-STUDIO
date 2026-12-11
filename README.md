# ÉLORA Skin & Beauty Studio

A Polish-language portfolio site for a fictional cosmetology studio in Warsaw. It combines an interactive 3D skincare campaign with a treatment catalogue, a price list and a demo appointment flow.

## Tech stack

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>3D experience</strong><br /><br />
      <img src="https://api.iconify.design/simple-icons/threedotjs.svg?color=%23835ab5" alt="" width="18" height="18" /> Three.js r182 · React Three Fiber
      <p>Interactive serum sculpture with a static fallback.</p>
    </td>
    <td width="50%" valign="top">
      <strong>Motion</strong><br /><br />
      <img src="https://api.iconify.design/simple-icons/gsap.svg?color=%2388ce02" alt="" width="18" height="18" /> GSAP ScrollTrigger<br />
      <img src="https://api.iconify.design/lucide/move.svg?color=%23835ab5" alt="" width="18" height="18" /> Lenis · CSS scroll-driven animations
      <p>Scroll-driven storytelling and a horizontal treatment gallery.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Web application</strong><br /><br />
      <img src="https://api.iconify.design/logos/nextjs-icon.svg" alt="" width="18" height="18" /> Next.js 16 · App Router<br />
      <img src="https://api.iconify.design/logos/react.svg" alt="" width="18" height="18" /> React 19 &nbsp;
      <img src="https://api.iconify.design/logos/typescript-icon.svg" alt="" width="18" height="18" /> TypeScript 5.9
      <p>Treatment catalogue, pricing and demo booking.</p>
    </td>
    <td width="50%" valign="top">
      <strong>Interface</strong><br /><br />
      <img src="https://api.iconify.design/logos/tailwindcss-icon.svg" alt="" width="18" height="18" /> Tailwind CSS 4 &nbsp;
      <img src="https://api.iconify.design/simple-icons/lucide.svg?color=%23f56565" alt="" width="18" height="18" /> Lucide
      <p>Responsive layouts and interface icons.</p>
    </td>
  </tr>
</table>

## Preview

![ÉLORA Skin & Beauty Studio social preview](public/images/og/og-image.jpg)

[Local preview](http://localhost:3000/) after starting the development server.

## Project structure

| Directory | Responsibility |
| --- | --- |
| [app/](app/) | App Router pages, shared layout, metadata and styles |
| [components/experience/](components/experience/) | WebGL sculpture, scroll-driven story and treatment gallery |
| [components/layout/](components/layout/) | Site navigation, page transitions and smooth scrolling |
| [data/](data/) | Studio details, treatment catalogue, pricing, editorial content and image metadata |
| [lib/](lib/) | Demo appointment availability and SEO helpers |
| [public/](public/) | Photography, campaign artwork and social preview |

## Local development

Use Node.js 20.9 or later and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/). Use `npm run dev -- --port 3103` to select a different port.

## Deployment

Copy [.env.example](.env.example) to `.env.local` and set `SITE_URL` to the final HTTPS origin. Deploy to a host that supports the Next.js runtime.

```sh
npm ci
npm run build
npm start
```

The portfolio defaults to `SITE_INDEXABLE=false`, which applies `noindex` and leaves the sitemap empty. Set it to `true` to enable indexing of the public content pages.

Appointment availability is simulated for the next 60 days in the Warsaw time zone. Forms keep their data in the current view and clear it after the simulation. A live booking flow requires server-side availability and confirmation.

## Accessibility and performance

The site includes a skip link, visible focus states and keyboard navigation. The treatment gallery becomes a vertical list on smaller screens and when scroll-driven CSS animations are unavailable. Reduced-motion mode uses a static hero illustration and keeps the story and treatments visible.

The homepage loads WebGL separately. Rendering pauses when the scene leaves the viewport or the browser tab is hidden. Mobile devices use simpler geometry and lower-resolution reflections. The hero falls back to a static illustration if WebGL is unavailable, the context is lost or rendering remains too slow. Space Grotesk and Sora are self-hosted as variable fonts.

## Verification

```sh
npm run typecheck
npm run lint
npm run build
```

To review the interactive experience locally, check the desktop gallery entry and exit, keyboard navigation in the mobile menu, reduced-motion mode and the demo booking flow.

## Image credits

See [IMAGE_CREDITS.md](IMAGE_CREDITS.md) for asset sources and licensing notes.

# Design

## Theme: "Parcel"

Your app, wrapped, addressed and sent. The idea explains the service to someone who has never published anything: you hand over a parcel, we get it to the stores. Light only. Scene: a non-technical person on a laptop in the evening, nervous about a bureaucratic process; a clear, bright, physical picture lowers the temperature. No dark mode (this audience reads dark UIs as "developer tools", our anti-reference).

## Color

Strategy: **Committed.** One cobalt blue carries whole bands (header, hero, page mastheads, closing). Values live in `src/index.css` (`@theme`).

- **Blue** (`primary-600`, rgb 3 86 224, the backdrop of the parcel photo): bands, buttons on paper, links (`primary-700`), the footer's deep blue is `primary-900`.
- **Marigold** (`marigold`): the one action on a blue band and inside the link field, ink text on it. Also "We'll publish it."
- **Kraft** (`kraft`): the parcel itself; the price band and closing boxes. Ink text only.
- **Paper** (`surface-50`) behind everything else; `white` is a warm off-white. Ink is `surface-900`. Never `#000` / `#fff`.
- **Green** means "done" or "passed", nothing else. Amber = needs attention. Red = true failure, always with a way forward.
- Text contrast floor: `surface-500` on paper; `surface-300/400` never carry text.

## Typography

- Display: **Archivo**, expanded (`font-stretch` 122% on h1/h2, 110% on h3), weight 900 for marketing headlines.
- Text: **Atkinson Hyperlegible Next**, designed to be easy to read, which is the point of the product.
- Both have width-matched fallbacks in `src/index.css` so headlines do not rewrap on load.

## Shapes

Parcels and labels have nearly square corners (4 to 8px, set by the radius tokens). Full circles only for postmarks, dots and avatars.

- **Shipping label**: white box, 2px ink rules, a barcode (`.barcode`, decoration only). Used for the address on the parcel and the price.
- **Postmark**: step number in a double ring (solid + dashed), joined by a dashed tracking line.
- **Logo**: a taped box seen from the corner (`src/components/Logo.tsx`, same shapes in `public/favicon.svg`).

## Components

- **Buttons** (`src/components/ui`): `primaryCta` / Button primary = blue, `sunCta` = marigold (blue bands), secondary = bordered white, ghost = text. One primary per screen.
- **PageBand**: the blue masthead public pages open with.
- **Card**: white, 1px `surface-200` border, used sparingly. Never nested.
- **Step rail (ShipFlowBar)**: the persistent "where am I" spine of the app.
- Anything focused is ringed in blue on paper and marigold inside `.on-blue`.

## Imagery

One photograph: the parcel (`src/assets/parcel.webp`, AI-generated). Its label is real text laid over it. Example apps shown anywhere are made up and say so. No stock people.

## Motion

Purposeful and brief: 200 to 500ms, ease-out. The example phone in "How it goes" is the one looping thing. Respect `prefers-reduced-motion`.

## Layout

- App and reading pages: narrow single column (`max-w-3xl/4xl`).
- Front page: `max-w-6xl`, bands alternate blue, paper, kraft for rhythm. At most five sections.
- Mobile first: every step must work one-handed on a phone.

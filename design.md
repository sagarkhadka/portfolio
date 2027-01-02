# Portfolio design system

## Direction

An editorial portfolio with a near-black canvas, warm amber accent, fine rules, large typographic statements, and compact monospace labels. The current GSAP hero remains the opening experience. Below it, content follows the structure and interactions in `me.html`.

## Color

| Token            | Dark      | Light     | Use                         |
| ---------------- | --------- | --------- | --------------------------- |
| `background`     | `#0d0e10` | `#f5f4f0` | Page canvas                 |
| `foreground`     | `#f3f2ee` | `#171819` | Main text                   |
| `surface`        | `#131518` | `#ffffff` | Cards and panels            |
| `surface-raised` | `#191c21` | `#eceae5` | Hover and raised surfaces   |
| `surface-muted`  | `#202329` | `#e3e1dc` | Secondary surfaces          |
| `text-muted`     | `#9a9994` | `#5d6168` | Supporting copy             |
| `text-subtle`    | `#9a9994` | `#777a80` | Metadata                    |
| `text-dim`       | `#6b6d76` | `#a1a2a5` | Unrevealed about text       |
| `ui-border`      | `#24272d` | `#d8d6d0` | Hairline rules and borders  |
| `accent`         | `#e89a54` | `#a85b19` | Section labels and emphasis |

The theme defaults to dark. The hero moon and sun controls set dark and light themes and persist the selection in local storage.

## Typography

| Role               | Font             | Use                                                            |
| ------------------ | ---------------- | -------------------------------------------------------------- |
| Headings and cards | Syne             | Section labels, project titles, craft cards, experience titles |
| Body               | Manrope          | About statement, descriptions, navigation, and contact labels  |
| Editorial hero     | Elsie            | Existing hero title                                            |
| Hero accent        | Great Vibes      | Existing scripted initials                                     |
| Hero pixel accent  | Pixelify Sans    | “Web developer” line in the existing hero                      |
| Metadata           | System monospace | Section indices, dates, technology labels                      |

## Layout

- Keep the existing animated hero as the opening viewport.
- Use a constrained content column with generous section spacing.
- Build the work list as a full width ledger with expandable craft notes.
- Stack the five craft cards on smaller screens; layer them diagonally on desktop. Clicking a card brings it forward.
- Pair a short practice statement with a two-column experience card grid.
- Display contact methods in a responsive four-column grid.

## Motion

- The hero keeps its existing word stagger and scale timeline, then reveals theme controls.
- Sections and cards fade upward once as they enter view.
- The About statement fills from muted gray to foreground as it scrolls through the viewport.
- Work notes expand with a short fade and upward settle; the disclosure remains native and keyboard accessible.
- Craft cards use a restrained lift on selection and return smoothly to rest.
- Reduced motion disables scroll-based entrance and text-fill motion.

## Implementation

Theme variables and component styles live in `app/globals.css`. The page retains server-side Prismic fetching and composes the About, Selected Works, and Experience sections from their existing slices. `PortfolioMotion` owns scroll-triggered reveals; `CraftSection` owns the interactive card stack.

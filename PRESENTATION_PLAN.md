# Qalamoon Compass — revised presentation plan

## Slide order (19 slides)

1. Cover
2. Project overview
3. Project problem — four original horizontal rows
4. Project objectives — four focused cards
5. Reference study — full-slide comparison table with highlighted Qalamoon Compass column
6. Kanban methodology — four stages in a horizontal 3-second automatic highlight cycle, followed by carded reasons
7. Platform workflow — number and icon above title and description
8. Use-case UML diagram
9. Activity diagram — upload project and extract information
10. Activity diagram — request AI suggestions
11. Activity diagram — translate project content
12. Class diagram
13. General architecture — supplied reference screenshot
14. Visual identity — supplied QC Light / QC Dark reference screenshot
15. Application technologies — larger visual stack panel
16. Service and validation tools — 3D orbit, orbiting service tokens, cursor-responsive QC core
17. Future directions — title and enlarged cards only
18. Practical application
19. Closing

## Design rules

- Remove the repeated QALAMOON COMPASS / University / Department top header from every regular slide.
- Use the existing dark/gold/mint palette, larger Arabic type, and more generous content areas.
- Prefer the QCArabic family. The source HTML's embedded font URL was stripped, so the deck tries a locally installed QCArabic font and `public/fonts/QCArabic.ttf` before using IBM Plex Sans Arabic.
- The two newly supplied screenshots are used as complete slide compositions for slides 13 and 14.
- UML slides show only a title and a large image. Clicking opens a modal viewer with drag-to-pan, mouse-wheel zoom, plus/minus controls, reset, and close.

## Missing original UML assets

The accessible uploads included the HTML and two reference screenshots, but not the three activity-diagram image files or the original class-diagram image. Those slide positions and viewer paths are implemented, but the original images must be copied into `public/diagrams/` using the filenames in its README. The use-case slide currently uses a clearly documented schematic recreation from the roles and functions already stated in the presentation; replace it with the original use-case export when available.

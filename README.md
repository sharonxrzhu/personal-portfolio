# Xinrong Zhu · Engineering & Creative Portfolio

Open index.html locally or run `python3 -m http.server 8000` from this folder. The site uses static files and relative paths for [GitHub Pages](https://sharonxrzhu.github.io/personal-portfolio/). No build step is needed.

## Update a project

In projects.js, copy an entry in the projects array. Give it a unique lowercase id for its URL and place it in reading order. Use section 0 for Research / Professional Projects, 1 for Coursework Projects, or 2 for Personal Projects. Use the optional tab field for a short right-edge label. Add tabLabel for a longer label on wide screens. The full title is available on hover and to screen readers. The About Me and Hobbies tabs open their own spreads. Each project tab at the top opens the first project in its section. An entry with just id, section, and title displays a coming-soon spread.

For a documented project, add image, alt, tags, media, goal, contributions, and results. Write goal and results as strings and contributions as an array of bullet points. Optional institution and date strings appear under the title. Add a links object with link labels as keys and URLs as values for reports, demos, and source code. Use the media array for project photos and MOV or MP4 demonstrations. The first photo appears only once. File names are case-sensitive. Add descriptive captions to mediaLabels in binder.js.

The optional previews map in projects.js pairs original paths with compressed images or MP4 copies. The photo dialog and original video links always use the source files. New entries appear automatically in the contents, grid, and page sequence.

## Personalize the desk

The seated Psyduck illustration lives in images/psyduck.svg and links to the lamp project. The maple surface is an AI-generated texture. The other three objects are CSS stand-ins. Set an object's image in desk.js to a relative path such as `images/bearmax.webp` to use a transparent cutout. Set width in pixels, angle in degrees, and left or right plus top or bottom as CSS lengths. Change tooltip and optional href to personalize its shortcut. Check that objects stay at the edges on smaller screens.

## Site layout

- binder.js renders the profile, index, skills, reusable spreads and grid.
- script.js handles URL navigation, keyboard controls and the photo viewer.
- motion.js handles dragging and cover and page animations. Reduced motion skips them.
- styles.css defines the desk, paper, rings, tabs and single-column layout.
- satellite.svg is the cover illustration. Update both index.html and binder.js if the résumé file moves.

Check the cover, #contents, deep links such as #edna, and #grid after changes. Drag inward from a page edge or use the arrows and folded corners. The binder reserves room for the bottom controls. Page contents reflow and scale down to fit the available paper without scrolling. Phones show one numbered page per turn, with #contents and #edna/2 as examples of right-hand page links.

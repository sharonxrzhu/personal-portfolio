# Xinrong Zhu · Engineering portfolio

Static HTML, CSS, and JavaScript for [GitHub Pages](https://sharonxrzhu.github.io/personal-portfolio/). Open index.html locally or run `python3 -m http.server 8000` from the repository root. No build step is needed.

## Updating projects

Edit the array in projects.js. Copy an existing entry and give it a unique lowercase URL id. Use section 0 for research, 1 for robotics and engineering, or 2 for creative projects. Keep projects grouped in reading order. An entry with just id, section, and title displays a coming-soon page.

For a complete entry, add image, alt, summary, tags, description, and media. Paths are relative to index.html and case-sensitive. Use the media array for photos and MOV or MP4 demonstrations. The main image only appears once. Each entry automatically appears in the contents, sequential navigation, and grid.

Profile and skills text live in script.js. The cover illustration is satellite.svg. Update both index.html and script.js if the résumé path changes.

# Illustration refinement guide

## Where the art lives
- `public/js/art.js` draws every illustration as inline SVG: `gG()` is the girl character, `scHome/scStudy/scSpace/scSound/scSnack/scNote` are the scenes, `mascot()` is Titi AI, `envel()` is the envelope.
- `public/assets/illustrations/*.svg` are standalone copies for a designer to open in Figma, Illustrator or Inkscape. If a designer redraws them, either keep the same function names and return the new SVG string, or switch the templates to `<img src="assets/illustrations/...">`.
- Scenes are placed by CSS (`.hdart`, `.heroart` in `styles.css`). Their size and position do not depend on the drawing, so art can be swapped without touching layout.

## Why the current characters read as childish
They use round heads, one simple ellipse per eye, a tiny curved smile, short neck, and the same line weight everywhere. Together that reads as a "friendly mascot" more than a teen action-comedy character.

## Target: expressive, angular, polished action-comedy TV animation
All of this describes a **style**. Do not copy any existing character, costume, hairstyle, logo or signature design. Invent your own cast.

**Shape language**
- Replace round head with a tapered, slightly angular face: wider cheekbones, a defined chin, a jaw that points a little.
- Hair as large, bold, graphic shapes with sharp points and one or two highlight cuts, not rounded buns.
- Hands, shoulders and clothing use straight edges and angles (jacket collars, sleeve cuffs, belt lines).

**Proportions**
- Older-teen proportions: about 6 to 7 heads tall in full-body poses, longer neck, narrower shoulders than the current "bust".
- Smaller head relative to the body in any full-length pose. Keep busts for section headers.

**Eyes and face (the biggest change)**
- Angular, almond or slanted eye shapes with a thick upper lash line and a thinner lower line. Large pupils with one hard highlight.
- Strong, separate eyebrows that do most of the acting: raised, flat, arched, one up.
- Mouth varies: smirk, open shout, side grin, flat deadpan. Show teeth for big expressions.
- Build an expression set (neutral, smug, surprised, determined, laughing) and pick one per section.

**Line and colour**
- Variable line weight: thick outer silhouette (about 3 to 4 px at 120 px), thin interior detail lines (about 1.2 px).
- Flat colour plus one hard-edged shadow shape per area. No gradients on characters.
- Keep the exact palette (#DCEEFF, #A9D2F5, #477FB8, #172F50, white). The skin and hair colours are the only exceptions and should be defined once as variables.

**Pose and staging**
- Replace front-on busts with three-quarter views and action poses: leaning on a desk, mid-throw, pointing, floating in zero gravity, headphones on with a head tilt.
- Add motion hints: speed lines, small impact shapes, a flying notebook, floating sparkles. Keep them small.
- Props carry personality: sticker-covered laptop, tennis racket or basketball for the sports touches in Titi's interests.

**Mood per section**
- Home: confident, welcoming. Study: focused with a sly grin. Curiosity: wide-eyed, mid-leap. Sound: eyes closed, head tilted. Snack: caught mid-bite, smug.

## Code refactor to make this practical
1. Split `gG()` into parts: `head(expression)`, `hair(style)`, `torso(outfit)`, `pose(name)`, so one set of parts yields many poses and expressions.
2. Move character colours into constants or CSS custom properties so skin, hair and outfit can change in one place.
3. Add a `character` config object per scene (`{expression, pose, outfit, prop}`) instead of hard-coded paths.
4. Export each finished scene to `public/assets/illustrations/` and add a quick visual test page (`/dev/art.html`, not deployed) that shows all scenes at header size and hero size.
5. Keep file size small: aim for under about 6 KB per scene. Reduce path precision, merge shapes and avoid filters.

## Workflow
1. Sketch the cast on paper first: three original characters and one mascot, with a model sheet each (front, three-quarter, five expressions).
2. Draw in a vector tool, export SVG, simplify paths, test at header size (about 100 px tall) and hero size (about 180 px).
3. Check legibility on both light and dark themes, and that no art overlaps text on a 360 px-wide phone.
4. Final rule: original characters only. Do not trace, reference closely or reproduce any existing show's characters, outfits or logos.

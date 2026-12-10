## Visual bible (CA1)

Poem of Bird started as a 2D platformer I made in Unity in 2024. In this course I took the role of AI art director and rebuilt its visual direction from the ground up.

- **Hook:** the stage is a pop-up storybook. Floating castles and papercraft sets rise from the pages while the player, a crow, jumps, glides and explores, collecting feathers and treasures.
- **Style:** environments are textured papercraft; characters and props get a sticker treatment, with bold black inner lines and a thick white outer border, so they stay readable against busy paper backgrounds.
- **Sheets:** a character turnaround (front, three-quarter, side, back), expressions, a branch weapon with three upgrade tiers, acorn collectibles and the white feather, environments and levels, in-scene vignettes, and a game UI styled as journal pages.

I first tried building a generation workflow in ComfyUI, then moved to ChatGPT and OpenAI image generation: I locked the character and style references first and iterated page by page against them, so every image shows the same crow in the same world.

## Concept trailer (CA2)

The trailer opens on a closed book. The pages open and a paper castle rises. The sticker crow leaps across floating platforms, lands with its branch, smashes a wooden barricade and finds a glowing white feather. The camera pulls back to the book, the pages turn into the player's journal, and the book closes on the title. Ten shots, about 39 seconds.

**Pipeline:** using the CA1 sheets as references, I made first and last keyframes for each shot; generated video in Jimeng with the Seedance model, mostly in first-and-last-frame mode, switching to omni-reference with only a first frame when an end frame broke continuity; trimmed the slow ease-in and ease-out of each clip and used curve speed in CapCut; and synthesised sound effects with a Python script, timed to each action and cut.

**A failed iteration:** shot two needed to push in from the whole book to the crow's platform. On the first try, the model invented a new close-up, changing the platform, the flagpole and the braziers, and it no longer matched the opening. I switched to using the real last frame of the previous shot, cropped in twice, as the target, added the crow in a small area only, and reduced the prompt to a simple push-in. On the second try the bridges, islands and props stayed in place. The lesson: real pixels constrain an end frame better than more words do.

## Takeaways

- Continuity is designed, not prompted: plan every cut and hide it behind a wall or a page turn.
- AI gives motion; editing gives rhythm. I direct the timing and the model fills in the in-betweens.
- Next, I would use this workflow as previs for game cinematics, adding depth and pose control in ComfyUI or a 3D blockout for exact camera paths.

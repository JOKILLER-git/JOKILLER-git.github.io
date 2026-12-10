## Design process

**Inspiration.** We wanted the calm, "no failure, just put it right" feel of *A Little to the Left*. Early ideas around weaving included an action runner where you knit bridges mid-run, a variant where your own scarf is the material, and a co-op workshop rushing orders. We chose the one closest to the craft itself: you hold the end of the yarn and knit a small swatch, stitch by stitch.

**Prototype one: a loom.** Players raised and lowered warp threads with buttons, then passed the weft through. It was tedious, because choosing over or under is not the fun part.

**Prototype two: gestures.** Real knitters never choose over or under; they make a motion and the crossing follows. So the player drags the yarn tip up through the eye of the next loop to pull a new loop through. Crossings are drawn with gap outlines so you can always see which strand is in front.

**The purl problem.** Our first purl gesture, pressing down through the loop, felt awkward. I realised the only real decision in each stitch is which side of the fabric the yarn is on, so I proposed making "wrap the yarn" its own action that flips that side. We built two versions, wrapping and dragging a tool, compared them, and chose wrapping.

**Silent failures.** Later, the yarn sometimes clearly passed through a loop without making a stitch. Instead of tuning numbers by guesswork, we reproduced the failures one by one, found seven distinct causes and added a regression test for each.

## Architecture: one set of rules, two presentations

The brief asked for a 2D version first and a 3D extension later. Before starting 3D we separated the rules (stitches, yarn side, fabric grid, levels, scoring, gesture recognition) from presentation, and recognised gestures in fabric coordinates (columns and rows) rather than screen pixels. Moving to 3D then left the core untouched. In 3D, "in front of / behind the fabric" becomes real depth, and right-dragging tilts the view so you can see the interlacing.

## How AI was used

I used Claude in two roles: a lead-designer conversation that discussed ideas with me and wrote task cards with acceptance criteria, and sub-agents that implemented each task in Godot, played the game with injected mouse input, and reported test results and screenshots. AI was fast at building, but only my own playtesting could judge whether it felt good, and the design calls stayed mine.

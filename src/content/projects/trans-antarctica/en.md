## Design process

**From pitch to playable.** The first assignment was a five-minute pitch for a card or dice game. I chose the 1989–90 International Trans-Antarctica Expedition, in which a six-nation team crossed the continent by dog sled with governments and institutions supporting them from home. Players are those home nations rather than the expedition itself, which puts cooperation (moving the expedition forward) and competition (national prestige) on the same table.

**Iterating the rules.** The card master went through several rebuilds, including a "construction engine" version and a "four ability archetypes" version. What survived is a card grammar: a construction card's ability mix sets its tier (single, double, triple), and each of the four abilities (Logistics, Engineering, Medical, Communications) maps to one effect family (draw, discount, recover, prestige). As the card pool grows, players can still predict an effect from its icons.

**Interaction principles.** Attack cards such as the Intelligence Agency automatically target whoever leads in prestige, let the target choose what to lose, and trigger only once when built. The aim is to check the leader without knocking anyone out, and to avoid kingmaking from player-chosen targets.

## Balancing with a simulator

Balance testing used an automated game simulator: four AI archetypes (balanced, specialist, diplomat, tempo), one per seat, playing 1,000 games per rule set, tracking game length, score gap, win rate by strategy and where prestige came from.

- Round one showed that doubled advanced Support produced 33% of all prestige, 52% of Diplomacy phases had nothing to do, and several high-tier cards were almost never built. Changing advanced Support to 1.5× (rounded down) cut the score gap from 14.7 to 9.9 and brought all four strategies to 23.8–27.0% win rate.
- After a refill change, the diplomat AI jumped to 72–78%. To tell an AI-tuning problem from a rules problem, I ran mirror matches between four identical AIs that differed only in diplomacy weight. More diplomacy kept winning, so the rules were the cause.
- Playtest version: one new event is revealed each time an event is resolved, and a successful lead nation gains +1 prestige. Simulated games average 14.4 rounds with a 9.5-point gap. The diplomat AI still wins about 51–53%, but I expect real players to refuse to partner with the leader, a check the AI cannot model, so that is the main thing to watch in human playtests, with a fallback rule ready (no bonus when the current leader leads).

## Visuals

The art direction is "the home-front war room, 1989": cards show institutions, factories, meeting tables and control rooms, and Antarctica appears only as a picture within the picture, on maps, telegrams and monitors. Expedition orange is the only warm colour in the palette and is reserved for the route, distance and advanced effects. Cards and board are rendered by script straight from the card master, so a number change is one re-export away.

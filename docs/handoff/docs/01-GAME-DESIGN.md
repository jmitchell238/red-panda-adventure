# 01 | Game design

## Confirmed by James and Tenley
- Original game about a red panda that was left behind on an outing and wants to find its owner.
- Play as the panda in 3D. Third-person animal perspective is the reference; do not recreate another game's levels, IP, art or story.
- Continuous progression across a world that feels open but gently leads the player along a primary route. No numbered levels or level completion panels.
- Adventure, not a puzzle-first game. Designed for children new to games, for James's Arcade Hub. Browser/iPad/Desktop support is a requirement.
- Oldest intended hardware: first-generation 12.9-inch iPad Pro. Native iOS packaging is not required.

## Proposed creative direction (confirm as development proceeds)
**Feel:** A tiny, curious animal in a friendly, storybook landscape. No dark horror, danger to owner, villain, timed pressure or punishment. Uncertainty in the opening quickly becomes an exciting search. Keep dialogue readable but play understandable without reading.

**Opening:** The panda naps at a picnic spot. A breeze scatters the little picnic blanket, revealing an item belonging to the owner. A short in-engine moment shows the owner looking for the panda from another path, establishing that the separation was an accident. Panda sniffs the item, stands up, and the player takes control. No long cutscene.

**Pillars:** 
1. Being a red panda is fun: a bouncy gait, ears twitching, a striped tail swishing, little sniffs, climbing, discovering tucked-away nooks.
2. Guidance without confinement: distinct landmarks, gently curving paths, environmental clues, optional sniff trail, friendly animal body language.
3. An emotional journey: a trail of familiar belongings builds anticipation. Reunite at the end. No return to menu after each area.
4. Every interaction is forgiving: fall into shallow water? Pop safely onto the bank; miss a jump? Immediately retry; lose direction? Sniff. Never lose progress.

## Gameplay loop
Explore → discover an object or friendly creature → interact → follow evidence or do a small action → next route becomes obvious → continue exploring. An optional collectible is a bonus rather than a requirement. Each route hazard has simple geometry and a clear visual language. New controls are introduced in context, one at a time.

| Action | Player feedback | Requirement |
|---|---|---|
| Walk/run | Body turns smoothly, tail follows, dust only on high setting | Analog movement, no separate sprint button on tablet initially |
| Jump | Predictable arc, landing squash/stretch | Generous coyote time and input buffering; optional contextual auto-hop |
| Sniff | Nose movement; soft dotted route hint on terrain | Can activate when lost; no mandatory collectible |
| Climb | Paw gesture near marked climbing surface | Authored paths, not arbitrary wall climbing |
| Interact | Icon appears when within reach | One context button for clue, animal or route |
| Rest | Sit and watch scenery | Optional charm; not a stamina system |

No lives, hunger, damage, combat, forced chase, inventory puzzle grid, multiplayer or complex economy in initial release. Avoid multiple-button combinations.

## Continuous world sketch
```
PICNIC MEADOW -> BAMBOO WOODS -> PEBBLE CREEK -> ORCHARD VILLAGE -> LANTERN HILL
    |                 |               |              |                 |
 flower nook      tree lookout     sandy bank     garden nook    reunion clearing
```
A suggested journey of 25–40 minutes, optionally split across sittings. These are streaming zones, not levels presented to the child. Distances are design parameters, not real geography. Don't use a massive world just to claim open world.

| Area | Distinct visual language | Main beat | Optional activity | Transition |
|---|---|---|---|---|
| Meadow | Grass, bright flowers, picnic blanket, hill silhouettes | Find familiar scarf; follow first scent | Find three butterflies/flowers | Narrow path behind fallen tree |
| Woods | Bamboo grove, moss rocks, soft dappling, hollow log | Follow bird pointing to creek; climb a low trunk | Lookout and keepsake | Covered trail opens to water |
| Creek | Blue ribbon river, rounded stepping stones | Retrieve clue near bank and help duckling cross | Explore sandy shore | Wooden footbridge |
| Village | Orchard, fences, round cottages, warm flags | Follow familiar ribbon; help squirrel with fruit | Find apple-shaped token | Path uphill beside orchard |
| Hill | Warm lanterns, distant treeline, family-friendly sunset palette | Hear/see owner's signal; follow final trail | Pause by scenic bench | Reunion clearing, no jump scare |

Proposed ending: panda recognizes owner by familiar scarf or backpack color before reaching them; owner sits and embraces panda. Tail wag and simple celebration. Continue exploring or restart via deliberate menu confirmation. No loss of collectibles if choosing to keep exploring.

## Guidance and controls
- Landscape is the primary play posture. Support portrait with a clear rotate suggestion rather than relying on a browser orientation lock; allow menus and safe fallback layout.
- Left thumb virtual stick, right-side large Jump and contextual Interact; Sniff nearby. Camera is assisted and auto-recenters gently. Optional swipe/touch drag outside buttons, optional keyboard camera controls.
- Desktop WASD/arrows, Space jump, E interact, Q sniff, Esc pause. Mouse drag is optional, not required. Map all inputs through actions. No need to move two sticks simultaneously.
- Show a short picture cue the first time, fade when action is completed. Hints can repeat on request, not after a fixed amount of nagging.
- Always show a readable visual indicator of the next useful direction. Provide reduced motion, adjustable volume, no flashing. Sound optional; core hints visual.
- Menu: Continue, New Game (confirm), Controls, Motion, Graphics (Auto/Low/High), sound off/on. No login. Save locally without collecting player identity.

## Playtest with Tenley
Observe without explaining the controls: can she move to the first clue, sniff when unsure, cross a log, and understand what she is doing? Record only anonymous notes locally, not video or telemetry. Let her choose the panda's name, color accents, one optional animal friend, and favorite part of the route. Those are next creative decisions, not blockers for the engineering spike.

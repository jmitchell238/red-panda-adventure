# Game design

Living design for Red Panda Adventure. The original handoff remains in `docs/handoff/docs/01-GAME-DESIGN.md`. When the two differ, this file wins.

## Confirmed by James and Tenley

- Original game about a red panda that was left behind and wants to find its master.
- Play as the panda in 3D, third-person, continuous world, no numbered levels.
- Adventure for children new to games. iPad is the primary target. Keyboard and mouse must also work so James can test on the computer.
- Oldest intended hardware: iPad Pro 12.9-inch 1st generation, last downloadable OS iPadOS 16.7.16.
- **Tenley, 24 December 2026:** the Guide is a tiny fairy. The world has fairy aspects.
- **Tenley, 24 December 2026:** one quest job is to restore the land. Parts of the world have been corrupted. The panda helps heal those places while journeying to find its master.

## Feel

A tiny curious animal in a friendly storybook landscape with fairy touches: soft glow, small winged guide, flowers, sparkles, and quiet magic. No dark horror, no villain chase, no timed pressure, no punishment.

"Corrupted" means the land looks poorly: dull color, wilted plants, dim fairy lights, still water. Healing makes it bright and alive again. Keep it sad-then-hopeful, never scary.

## Guide

The Guide is a tiny fairy who travels with the panda.

- The fairy stays near the panda, readable from the follow camera.
- The fairy points, glows, or flutters toward the next useful place.
- The fairy reacts when the panda sniffs, finds a clue, or heals a spot.
- The fairy does not talk in long text. Play should still make sense without reading.
- Name, colors, and exact look are still Tenley's to choose.

The fairy is a companion and guide, not a second playable character, and does not need a second stick.

## Quest

The journey has two threads that stay together:

1. Follow clues toward the master.
2. Restore corrupted places along the way.

Healing a place is a small, forgiving action: approach, interact, watch the land recover. No fail state. Optional collectibles never block the main path.

Suggested shape, still flexible:

```
opening meadow -> fairy meeting -> first sick patch to heal -> clues toward master
        |                                                      |
   fairy sparkle nook                                   restored grove
```

The earlier zone names (meadow, woods, creek, village, hill) can stay as geography. Fairy details and restoration beats now belong in those places.

## Restoration loop

Explore → notice a dull or wilted place → fairy draws attention to it → interact to help heal → color, plants, and light return → next clue or path becomes clearer → continue toward the master.

Healing feedback should be visual first: color returns, flowers open, fairy lights brighten, the fairy celebrates.

## Ending

The panda finds the master. The restored land feels well again. Reunion stays gentle. Continue exploring or restart from a deliberate menu.

## Still open

- Fairy name and look
- Panda name
- How many restoration spots in the first playable story slice
- Whether "master" is the on-screen word, or a warmer name Tenley prefers

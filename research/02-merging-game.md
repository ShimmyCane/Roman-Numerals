# 02. The merging game (TODO: merging tiles into the next value)

## The idea
Tiles slide on a small board. Two equal tiles that meet merge into the next value. In 2048 the merged tile doubles; here the question is what the tiles should be.

## What was found
- 2048 is played on a 4 by 4 grid; tiles slide with the arrow keys, and a tile cannot merge twice in one move. Source: [Wikipedia, 2048 (video game)](https://www.wikipedia.org/wiki/2048_(video_game)).
- The number sense it teaches is powers of two, one merge at a time. Source: [Transum](https://transum.org/Software/Game/2048/).
- The mechanic is simple and builds up in difficulty as tiles fill the board. Source: a [design critique](https://medium.com/design-for-educational-games/2048-design-for-educational-games-1a2ffa2e8195).
- No controlled study of learning outcomes was found.

## The Roman problem
Doubling does not fit. I and I make II, II and II make IIII, which is not standard. The game must follow the rules already in the tool (`roman.js`): standard form, subtractive pairs written as IV, IX, XL and so on.

## Options

**Option 1: the 1-2-5 ladder (recommended).**
- Tiles carry values 1, 2, 5, 10, 20, 50, 100 and so on. A merge sums two equal tiles and writes the result in standard form: I + I shows II; II + II shows IV; V + V shows X; X + X shows XX.
- Why: every value has one correct written form, so the merge teaches the rules. The one-to-one link to the written form is the lesson.
- Check: every value from 1 to 3999 has a standard form in `roman.js`, so a merge cannot produce an illegal numeral. The test would run every merge over the sample set.
- Cost: medium. New tile logic, but the numerals already exist.

**Option 2: a trading board.**
- Five I's trade for V, two V's for X, and so on, as a board the child plays on, like the Regroup tab.
- Why: closest to how the numeral is built, and to the counting-board history in Long Ago.
- Cost: less like a game. Small to medium.

**Option 3: a target game.**
- Merge tiles to reach a target number (for example XXX), with a time-free board.
- Why: gives the game an aim.
- Cost: the target must be chosen so the child can see it is reachable.

## Recommendation
Option 1, with one rule written on screen: "The tile shows the standard way to write the sum." Build a headless test that merges every pair from 1 to 100 and checks the result against `roman.js`.

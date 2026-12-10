# Mystic Dice: first release brief

Status: First-release scope agreed; implementation details may evolve

## Product

Mystic Dice is a browser-based 3D dice roller for tabletop players and game masters. It should make common rolls quick to enter, easy to verify, and pleasant to watch. The numeric result is the source of truth; the 3D scene shows that result without requiring realistic physics.

## Core workflow

1. Enter a roll such as `d20`, `2d6 + 3`, or `2d6 + 1d8 + 3`. Quick-add controls help build an expression without typing it all.
2. Roll once and see the individual die values, modifier, and total. The dice animate to match the result.
3. Review recent rolls and make another roll without resetting the page.

## First-release scope

- Support D4, D6, D8, D10, D12, D20, and D100. A D100 roll produces an integer from 1 through 100, with a visual representation clearly identified as a percentile roll.
- Support mixed die types in one roll. Accept case-insensitive `NdS` terms joined by `+`, an optional signed integer modifier, and optional spaces. Omitted `N` means one die. Examples: `d20`, `2D6 + d8`, `2d6 + 1d8 - 3`.
- Limit each expression to 20 dice so the animation remains responsive.
- Show a clear, readable breakdown of each die's value and the final total. Store the last 20 rolls for the current browser session; users can clear the history.
- Make invalid expressions actionable: identify the problem near the input and do not start a roll.
- Keep rolling usable with a keyboard, on a small screen, with reduced motion enabled, and when 3D rendering is unavailable. Announce completed results to assistive technology.
- Generate independent, uniform values for each die. The result must remain correct regardless of animation timing or rendering performance.
- Deliver as a static, client-side web app with no account or server dependency.

## Acceptance examples

- `2d6 + 1d8 + 3` produces three die values in the appropriate ranges and a total equal to their sum plus 3.
- `d100` can produce every integer from 1 through 100; its result and visual label cannot be confused with a D10 roll.
- Every die type available in the interface renders and rolls without an error.
- Repeated clicks during an animation cannot duplicate, lose, or mislabel a result.
- A completed roll remains readable when 3D is unavailable or motion is reduced.
- The production build and core automated checks pass.

## Outside the first release

Accounts, cross-device history, multiplayer, realistic physics, custom shaders, AI features in the app, saved presets, and advanced dice notation such as exploding dice or keep/drop rules.

## Agreed decisions

The first release serves tabletop players and game masters, supports mixed-die rolls, limits each roll to 20 dice, and keeps the last 20 rolls for the current browser session. The remaining details above form the working specification and can be refined during implementation.

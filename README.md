# ui-kyiv-vibe

A Claude Code mod that brings the vibe of a 1990s Kyiv courtyard to the chat: an AI-generated image of a warm sunset over a courtyard between apartment blocks, set behind the conversation in the Claude desktop and mobile apps, in both light and dark mode.

![The original AI-generated image](assets/original-image.png)

## What it does

- Draws the courtyard image full-window behind the conversation, under a soft veil so text stays readable (white 35% → 50% in light mode, near-black 45% → 60% in dark mode, top to bottom).
- Paints a solid frame behind the top bar and the side rail (#181818 in dark mode, #f4f4f3 in light mode), with the image set in a rounded card inside it.
- Turns on the app's frosted glass, so the message box and other bottom panels show the image through them instead of covering it.

The terminal and editors draw no backdrop, so there the mod does nothing.

## Why the background isn't the image itself

Claude Code backdrops must be pure vector: embedded pictures are refused. `hooks/scene.ts` is a vector version of `assets/original-image.png`: the image averaged down to a 144×81 grid of 32 colours, drawn as SVG paths and lightly blurred. That's why it looks softer than the original. The original image is included for reference and to regenerate the scene.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install ui-kyiv-vibe --marketplace saratstad/ui-kyiv-vibe
```

Answer `y` to add the marketplace, then pick a scope (user makes it apply to every session).

From a shell:

```bash
claude plugin install ui-kyiv-vibe --marketplace saratstad/ui-kyiv-vibe
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `saratstad/ui-kyiv-vibe`, then Add plugin.

Turn it off or on again:

```bash
claude plugin disable ui-kyiv-vibe@ui-kyiv-vibe --scope user
claude plugin enable ui-kyiv-vibe@ui-kyiv-vibe --scope user
```

Open sessions pick up a change after a restart or `/reload-plugins`.

## Adjusting it

Everything visual lives in the `SCENE` string in `hooks/scene.ts`:

- **Veil strength:** the `stop-opacity` values on `.t` (top) and `.b` (bottom), with the dark-mode values inside the `@media (prefers-color-scheme: dark)` block.
- **Frame colour:** `.f{fill:...}`, light and dark.
- **Frame size and corner rounding:** `.card{x:52px;y:40px;...;rx:14px}`, matching the collapsed sidebar. With the sidebar expanded, the image shows behind it.

The frosted-glass strength is in `hooks/register.tsx` (`glass: { blur: 10, opacity: 0.35 }`).

## Files

- `.claude-plugin/plugin.json`: the manifest
- `hooks/hooks.json`, `hooks/register.tsx`: sets the theme at session start and draws the backdrop
- `hooks/scene.ts`: the generated vector scene
- `assets/original-image.png`: the original AI-generated image (1672×941)

## License

MIT: free to use, change and copy, including the image in `assets/`. See [LICENSE](LICENSE).

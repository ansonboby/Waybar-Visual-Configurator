# UI/UX Brief

## Aesthetic & Theme
*   **Vibe:** Terminal-sleek, minimalist, dark mode by default. Heavily inspired by the Catppuccin Macchiato or Tokyo Night color palettes.
*   **Typography:** Inter for the app UI, JetBrains Mono (or similar monospace) for the code export blocks and the Waybar preview text.

## Layout Structure
*   **Top (20% height):** The "Desktop Preview". A fake desktop wallpaper background containing the rendered Waybar.
*   **Bottom Left (25% width):** The Palette. A scrollable list of draggable Waybar modules (Workspaces, Clock, Network, Battery, Pulseaudio, Custom).
*   **Bottom Center (50% width):** The Layout Builder. Three drop zones representing Left, Center, and Right. Users construct the bar order here.
*   **Bottom Right (25% width):** The Inspector. Context-aware properties panel. If a module is selected, it shows module settings. If nothing is selected, it shows global CSS settings.
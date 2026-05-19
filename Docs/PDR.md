# Product Requirements Document: Waybar Visualizer

## Overview
A client-side web application that allows users to visually build, configure, and preview a Waybar status bar for Wayland compositors (like Hyprland). The app outputs valid `config` (JSON) and `style.css` files.

## Target Audience
Linux desktop customizers (ricers) who want to iterate on Waybar designs rapidly without constantly editing text files and reloading the bar.

## Core Features
1. **Live Preview:** A simulated desktop environment at the top of the screen displaying the bar exactly as it would look.
2. **Drag & Drop Layout:** Ability to drag modules into `modules-left`, `modules-center`, and `modules-right` zones.
3. **Module Configurator:** Click a module to edit its specific properties (e.g., `format`, `tooltip`, `max-length`).
4. **Style Editor:** Visual sliders for margins, padding, border-radius, and hex/color-picker inputs for background/foreground colors.
5. **One-Click Export:** Generates the raw `config` (JSON) and `style.css` to be copied directly to `~/.config/waybar/`.

## Non-Goals
*   No backend database.
*   No user authentication.
*   No execution of arbitrary shell scripts (custom modules will just be placeholders in the preview).
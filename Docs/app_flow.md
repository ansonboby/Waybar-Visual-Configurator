# App Flow & User Journey

## 1. Initialization
*   User loads the app.
*   The state initializes with a "Default" Waybar layout (Workspaces on left, Clock in center, Tray/Audio/Battery on right).
*   The Live Preview renders this default state.

## 2. Interaction Loop
*   **Add:** User drags a module from the "Available Modules" sidebar into one of the three bar zones.
*   **Edit:** User clicks the "Clock" module in the preview. The right sidebar switches to "Module Settings" (showing inputs for 12h/24h format, timezone, colors).
*   **Style:** User switches to the "Global Theme" tab and changes the base background color and border-radius. The Live Preview updates instantly.

## 3. Resolution
*   User clicks "Export".
*   A modal appears with two tabs: `config` and `style.css`.
*   User clicks "Copy to Clipboard" for each, pastes them into their local system, and restarts Waybar.
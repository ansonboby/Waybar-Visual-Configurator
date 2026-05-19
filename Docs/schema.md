# Data Schema

## Global State (Zustand Store)
```json
{
  "layout": {
    "layer": "top",
    "position": "top",
    "height": 30,
    "spacing": 4,
    "modules-left": ["hyprland/workspaces", "custom/media"],
    "modules-center": ["clock"],
    "modules-right": ["pulseaudio", "network", "battery", "tray"]
  },
  "modules": {
    "clock": {
      "format": "{:%H:%M}",
      "tooltip-format": "<big>{:%Y %B}</big>\n<tt><small>{calendar}</small></tt>"
    },
    "pulseaudio": {
      "format": "{volume}% {icon}",
      "format-icons": ["", "", ""]
    }
  },
  "theme": {
    "backgroundColor": "#1e1e2e",
    "textColor": "#cdd6f4",
    "accentColor": "#89b4fa",
    "borderRadius": "8px",
    "modulePadding": "0 10px",
    "margin": "5px 10px"
  }
}
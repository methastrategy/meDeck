/**
 * @file meDeck (medeck)
 * meDeck Studio — High-Impact Interactive Presentation Studio
 * Part of meCraft Creative & Document Suite
 */

import { StudioShell } from '@mecraft/studio-shell';

export const APP_METADATA = {
  id: 'medeck',
  name: 'meDeck',
  title: 'meDeck Studio — High-Impact Interactive Presentation Studio',
  tagline: 'High-Impact Interactive Presentation Studio',
  category: 'CREATIVE',
  version: '1.0.0',
  status: 'preview',
  inspiredBy: 'Apple Keynote / Slidev',
  supportedExtensions: [".deck",".pptx",".pdf"],
  privacyInvariant: '100% In-Device RAM Privacy (Zero-Cloud Upload)'
} as const;

export function getAppInfo() {
  return APP_METADATA;
}

export function createStudioShell(target?: HTMLElement | string): StudioShell {
  const shell = new StudioShell({
    appId: 'medeck',
    appName: 'meDeck',
    appTag: 'Preview',
    showUpdateBtn: false,
    autoSteamStartup: false,
    version: '1.0.0',
    documentTitle: 'meDeck Studio — High-Impact Interactive Presentation Studio',
    theme: 'luxury-dark',
    menu: [
    {
        "id": "file",
        "disabled": true,
        "label": "File",
        "items": [
            {
                "id": "present",
                "disabled": true,
                "label": "Start Presentation (F5)"
            }
        ]
    }
],
    ribbon: [
    {
        "id": "tools",
        "tools": [
            {
                "id": "add-slide",
                "disabled": true,
                "label": "+ New Slide"
            },
            {
                "id": "layout",
                "disabled": true,
                "label": "Layout"
            },
            {
                "id": "transition",
                "disabled": true,
                "label": "Transition"
            },
            {
                "id": "play",
                "disabled": true,
                "label": "Present"
            },
            {
                "id": "thai-font",
                "disabled": true,
                "label": "🇹🇭 Sarabun"
            },
            {
                "id": "thai-num",
                "disabled": true,
                "label": "๑๒๓"
            }
        ]
    }
],
    panes: {
      left: {
        title: 'Slides Deck',
        initialWidth: 180,
        minWidth: 140,
        collapsible: true,
        content: "<div style=\"padding: 10px; font-size: 11px; color: #f1f5f9;\">Slide 1: Title & Hero<br><br>Slide 2: Architecture</div>"
      },
      center: {
        content: "<div style=\"display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; background: #07080d; color: #f1f5f9;\">Preview • 16:9 Presentation Canvas Artboard sample</div>"
      },
      right: {
        title: 'Slide Animations',
        initialWidth: 240,
        minWidth: 180,
        collapsible: true,
        content: "<div style=\"padding: 10px; font-size: 11px; color: #94a3b8;\">Magic Move Transition: 600ms Ease</div>"
      }
    },
    statusBar: {
      showPrivacyBadge: true,
      items: [
    {
        "id": "status-msg",
        "content": "meDeck Ready · Slide 1 of 12"
    }
]
    }
  });

  if (target) {
    shell.mount(target);
  }

  return shell;
}

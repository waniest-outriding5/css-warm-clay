// ==UserScript==
// @name         Warm Clay: Twitch
// @namespace    warm-clay-twitch
// @version      1.2.0
// @updateURL    https://raw.githubusercontent.com/waniest-outriding5/css-warm-clay/main/warm-clay-twitch.user.js
// @downloadURL  https://raw.githubusercontent.com/waniest-outriding5/css-warm-clay/main/warm-clay-twitch.user.js
// @match        https://www.twitch.tv/*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

GM_addStyle(`
  :root, .tw-root--theme-dark, .tw-root--theme-light {
    color-scheme: dark;
    --color-background-body: #262624 !important;
    --color-background-base: #262624 !important;
    --color-background-alt: #2c2c2a !important;
    --color-background-alt-2: #3a3a37 !important;
    --color-background-float: #3a3a37 !important;
    --color-background-input: #3a3a37 !important;
    --color-background-input-focus: #3a3a37 !important;
    --color-background-button-secondary-default: #3a3a37 !important;
    --color-text-base: #faf9f5 !important;
    --color-text-alt: #c9c7bd !important;
    --color-text-alt-2: #c9c7bd !important;
    --color-text-input: #faf9f5 !important;
    --color-text-button-secondary: #faf9f5 !important;
    --color-fill-button-icon: #faf9f5 !important;
    --color-text-link: #e89a7d !important;
    --color-background-button-primary-default: #d97757 !important;
    --color-background-button-primary-hover: #c96442 !important;
    --color-text-button-primary: #1f1e1d !important;
    --color-border-base: #4a4a46 !important;
    --color-accent: #d97757 !important;
  }

  body, main, .chat-room, .stream-chat,
  .channel-root__right-column, .channel-root__info {
    background-color: #262624 !important;
    color: #faf9f5 !important;
  }

  .top-nav__menu, .side-nav, .side-nav__overlay-wrapper, .stream-chat-header {
    background-color: #2c2c2a !important;
    color: #faf9f5 !important;
  }

  .chat-line__message, .chat-line__status { color: #faf9f5 !important; }

  .chat-author__display-name,
  .chat-author__intl-login,
  .seventv-chat-user-username {
    -webkit-text-fill-color: color-mix(in oklab, currentColor 65%, white) !important;
  }

  .tw-channel-status-text-indicator > span { font-size: 0 !important; }

  .tw-channel-status-text-indicator > span::after {
    content: "Етер";
    font-size: 13px;
    line-height: 1.5;
  }

  body, body *, input, textarea, button {
    font-family: "IBM Plex Sans", system-ui, sans-serif !important;
  }
`);
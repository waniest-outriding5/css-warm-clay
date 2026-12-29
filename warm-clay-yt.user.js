// ==UserScript==
// @name         Warm Clay: YouTube
// @namespace    warm-clay-yt
// @version      1.2.1
// @updateURL    https://raw.githubusercontent.com/waniest-outriding5/css-warm-clay/main/warm-clay-yt.user.js
// @downloadURL  https://raw.githubusercontent.com/waniest-outriding5/css-warm-clay/main/warm-clay-yt.user.js
// @match        https://www.youtube.com/*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

GM_addStyle(`
  html[dark], html[dark] [dark] {
    --yt-spec-base-background: #262624 !important;
    --yt-spec-raised-background: #2c2c2a !important;
    --yt-spec-menu-background: #3a3a37 !important;
    --yt-spec-general-background-a: #262624 !important;
    --yt-spec-general-background-b: #262624 !important;
    --yt-spec-general-background-c: #2c2c2a !important;
    --yt-spec-text-primary: #faf9f5 !important;
    --yt-spec-text-secondary: #c9c7bd !important;
    --yt-spec-call-to-action: #e89a7d !important;
  }

  html[dark], html[dark] body, html[dark] ytd-app,
  html[dark] ytd-feed-filter-chip-bar-renderer #chips-wrapper,
  html[dark] ytd-rich-grid-renderer #header,
  html[dark] #frosted-glass {
    background: #262624 !important;
  }

  html[dark] #masthead-container #background,
  html[dark] ytd-masthead,
  html[dark] ytd-mini-guide-renderer,
  html[dark] #guide-content {
    background: #2c2c2a !important;
  }

  .ytp-play-progress, .ytp-scrubber-button { background: #d97757 !important; }

  html[dark] .ytChipShapeChip.ytChipShapeInactive,
  html[dark] .ytSpecButtonShapeNextTonal.ytSpecButtonShapeNextMono {
    background: #3a3a37 !important;
    color: #faf9f5 !important;
  }

  html[dark] .ytChipShapeChip.ytChipShapeActive {
    background: #d97757 !important;
    color: #1f1e1d !important;
  }

  yt-light-shape, .contribYtLightShapeHost { display: none !important; }

  .ytSpecButtonShapeNextEnableBackdropFilterExperiment {
    backdrop-filter: none !important;
    box-shadow: none !important;
  }

  .ytp-delhi-modern .ytp-left-controls .ytp-button,
  .ytp-delhi-modern .ytp-right-controls,
  .ytp-delhi-modern .ytp-time-wrapper,
  .ytp-delhi-modern .ytp-chapter-container {
    background: transparent !important;
    backdrop-filter: none !important;
  }

  body, body *, input, textarea, button {
    font-family: "IBM Plex Sans", Arial, sans-serif !important;
  }
    /* Смуга перегляду на прев'ю та в плеєрі */
  .ytThumbnailOverlayProgressBarHostWatchedProgressBarSegment,
  ytd-thumbnail-overlay-resume-playback-renderer #progress,
  .ytp-play-progress,
  .ytp-scrubber-button {
    background: #d97757 !important;
  }
`);
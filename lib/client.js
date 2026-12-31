window.__ModuleLoader__.load({
  id: 'dsh-skill-manager',
  factory: (require) => {
    const module = { exports: {} }
    const exports = module.exports
    const React = require('react')
    const { useState, useEffect, useMemo, useRef, useCallback } = React
    const h = React.createElement

    const API = '/skill-manager/api'
    const ICON_COLORS = ['#4f7cff', '#7c5cff', '#0e9bd8', '#0f9f7a', '#e08a12', '#d9538f']
    const CSS = `.skm-root{--skm-bg:var(--dsw-alias-bg-base,#f7f8fb);--skm-card:var(--dsw-alias-bg-layer-1,#ffffff);--skm-card-2:var(--dsw-alias-bg-layer-2,#f1f4f9);--skm-card-3:var(--dsw-alias-bg-layer-3,#e9eef6);--skm-mask:var(--dsw-alias-bg-mask-1,rgba(15,23,42,.34));--skm-text:var(--dsw-alias-label-primary,#172033);--skm-text-2:var(--dsw-alias-label-secondary,#4a5872);--skm-text-3:var(--dsw-alias-label-tertiary,#74829a);--skm-border:var(--dsw-alias-border-l2,rgba(23,32,51,.10));--skm-border-strong:var(--dsw-alias-border-l3,rgba(23,32,51,.17));--skm-primary:var(--dsw-alias-button-info-fill,#3f6fff);--skm-primary-hover:var(--dsw-alias-state-business-primary,#2f5fe6);--skm-on-primary:var(--dsw-alias-label-primary-foreground,#ffffff);--skm-green:var(--dsw-alias-state-success-primary,#0f9f6e);--skm-red:var(--dsw-alias-state-error-primary,#dc3d4b);--skm-radius-sm:var(--dsw-radius-sm,6px);--skm-radius-md:var(--dsw-radius-md,10px);--skm-radius-lg:var(--dsw-radius-lg,14px);--skm-font:var(--dsw-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif);position:relative;flex:1 1 auto;width:100%;height:100%;min-height:0;overflow:auto;color:var(--skm-text);background:var(--skm-bg);font-family:var(--skm-font);font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased;}.skm-root *,.skm-root *::before,.skm-root *::after{box-sizing:border-box;}.skm-root button,.skm-root input,.skm-root select,.skm-root textarea{font:inherit;color:inherit;}.skm-root button{cursor:pointer;}.skm-root button:disabled{cursor:not-allowed;}.skm-root button:focus-visible,.skm-root input:focus-visible,.skm-root select:focus-visible,.skm-root [tabindex]:focus-visible{outline:2px solid var(--skm-primary);outline-offset:2px;}.skm-page{width:100%;max-width:1240px;margin:0 auto;padding:30px 32px 60px;}.skm-header{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;flex-wrap:wrap;margin-bottom:24px;}.skm-heading{min-width:0;}.skm-title-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;}.skm-title{margin:0;font-size:28px;line-height:1.2;letter-spacing:-.4px;font-weight:750;}.skm-total{display:inline-flex;align-items:center;height:24px;padding:0 10px;border-radius:999px;background:var(--skm-card-2);color:var(--skm-text-2);font-size:12px;font-weight:650;white-space:nowrap;}.skm-title-counts{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;}.skm-total-builtin{background:color-mix(in srgb,var(--skm-green) 10%,var(--skm-card-2));color:color-mix(in srgb,var(--skm-green) 72%,var(--skm-text));}.skm-total-installed{background:color-mix(in srgb,var(--skm-primary) 11%,var(--skm-card-2));color:color-mix(in srgb,var(--skm-primary) 84%,var(--skm-text));}.skm-subtitle{margin:8px 0 0;color:var(--skm-text-2);font-size:14px;max-width:620px;}.skm-header-actions{display:flex;align-items:center;gap:10px;flex-shrink:0;}.skm-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:36px;padding:0 14px;border-radius:var(--skm-radius-md);border:1px solid var(--skm-border);background:var(--skm-card);color:var(--skm-text);font-size:13px;font-weight:600;white-space:nowrap;transition:background .15s ease,border-color .15s ease,box-shadow .15s ease,transform .15s ease;}.skm-btn:hover:not(:disabled){background:var(--skm-card-2);border-color:var(--skm-border-strong);}.skm-btn:active:not(:disabled){transform:translateY(1px);}.skm-btn:disabled{opacity:.55;}.skm-btn-primary{background:var(--skm-primary);border-color:transparent;color:var(--skm-on-primary);box-shadow:0 3px 10px color-mix(in srgb,var(--skm-primary) 26%,transparent);}.skm-btn-primary:hover:not(:disabled){background:var(--skm-primary-hover);border-color:transparent;}.skm-btn-icon{width:36px;padding:0;}.skm-btn-ghost{background:transparent;border-color:transparent;color:var(--skm-text-2);}.skm-btn-ghost:hover:not(:disabled){background:var(--skm-card-2);border-color:transparent;color:var(--skm-text);}.skm-btn-danger{background:var(--skm-red);border-color:transparent;color:#fff;}.skm-btn-danger:hover:not(:disabled){background:color-mix(in srgb,var(--skm-red) 86%,#000);border-color:transparent;}.skm-btn-danger-outline{background:transparent;border-color:color-mix(in srgb,var(--skm-red) 36%,var(--skm-border));color:var(--skm-red);}.skm-btn-danger-outline:hover:not(:disabled){background:color-mix(in srgb,var(--skm-red) 9%,transparent);border-color:color-mix(in srgb,var(--skm-red) 55%,var(--skm-border));}.skm-spin{animation:skm-spin 1s linear infinite;}@keyframes skm-spin{to{transform:rotate(360deg);}}.skm-toolbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:20px;}.skm-conversation-wrap{position:relative;display:flex;align-items:center;gap:8px;min-width:0;flex:0 1 300px;}.skm-conversation-label{display:inline-flex;align-items:center;gap:6px;color:var(--skm-text-3);font-size:12px;font-weight:600;white-space:nowrap;flex-shrink:0;}.skm-select-shell{position:relative;min-width:0;flex:1 1 auto;}.skm-select{appearance:none;-webkit-appearance:none;width:100%;height:36px;padding:0 30px 0 12px;border:1px solid var(--skm-border);border-radius:var(--skm-radius-md);background:var(--skm-card);color:var(--skm-text);font-size:13px;font-weight:600;cursor:pointer;text-overflow:ellipsis;}.skm-select:hover{border-color:var(--skm-border-strong);}.skm-select-chevron{position:absolute;right:10px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--skm-text-3);}.skm-search{position:relative;flex:1 1 220px;min-width:170px;max-width:380px;}.skm-search-icon{position:absolute;left:11px;top:50%;transform:translateY(-50%);color:var(--skm-text-3);pointer-events:none;}.skm-search-input{width:100%;height:36px;padding:0 32px 0 34px;border:1px solid var(--skm-border);border-radius:var(--skm-radius-md);background:var(--skm-card);color:var(--skm-text);font-size:13px;}.skm-search-input::placeholder{color:var(--skm-text-3);}.skm-search-input:hover{border-color:var(--skm-border-strong);}.skm-search-clear{position:absolute;right:6px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--skm-text-3);}.skm-search-clear:hover{background:var(--skm-card-2);color:var(--skm-text);}.skm-segmented{display:inline-flex;align-items:center;gap:2px;padding:3px;border-radius:var(--skm-radius-md);background:var(--skm-card-2);flex-shrink:0;}.skm-seg{display:inline-flex;align-items:center;gap:5px;height:30px;padding:0 10px;border:0;border-radius:7px;background:transparent;color:var(--skm-text-2);font-size:12px;font-weight:600;white-space:nowrap;}.skm-seg:hover:not(:disabled){color:var(--skm-text);}.skm-seg[aria-pressed="true"]{background:var(--skm-card);color:var(--skm-text);box-shadow:0 1px 3px rgba(15,23,42,.10);}.skm-seg:disabled{opacity:.45;}.skm-seg-count{color:var(--skm-text-3);font-weight:500;font-variant-numeric:tabular-nums;}.skm-banner{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;padding:10px 14px;border-radius:var(--skm-radius-md);background:color-mix(in srgb,var(--skm-red) 8%,var(--skm-card));border:1px solid color-mix(in srgb,var(--skm-red) 25%,var(--skm-border));color:var(--skm-text);font-size:13px;}.skm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(252px,1fr));gap:14px;align-items:stretch;}.skm-card{display:flex;flex-direction:column;min-width:0;min-height:176px;padding:17px 17px 13px;border:1px solid var(--skm-border);border-radius:var(--skm-radius-lg);background:var(--skm-card);transition:border-color .16s ease,box-shadow .16s ease,transform .16s ease;}.skm-card:hover{border-color:var(--skm-border-strong);box-shadow:0 6px 22px rgba(15,23,42,.07);transform:translateY(-1px);}.skm-card-top{display:flex;align-items:flex-start;gap:11px;min-width:0;}.skm-skill-icon{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:38px;height:38px;border-radius:11px;font-size:17px;font-weight:750;letter-spacing:-.4px;line-height:1;user-select:none;}.skm-skill-meta{min-width:0;flex:1 1 auto;padding-top:1px;}.skm-skill-name{margin:0;font-size:14px;line-height:1.35;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.skm-badges{display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-top:4px;}.skm-badge{display:inline-flex;align-items:center;height:19px;padding:0 6px;border-radius:5px;background:var(--skm-card-2);color:var(--skm-text-2);font-size:10.5px;font-weight:600;line-height:1;white-space:nowrap;}.skm-badge-installed{background:color-mix(in srgb,var(--skm-primary) 11%,transparent);color:color-mix(in srgb,var(--skm-primary) 86%,var(--skm-text));}.skm-badge-builtin{background:color-mix(in srgb,var(--skm-green) 9%,var(--skm-card-2));color:color-mix(in srgb,var(--skm-green) 68%,var(--skm-text));}.skm-card-desc{flex:1 1 auto;margin:11px 0 12px;color:var(--skm-text-2);font-size:12.5px;line-height:1.6;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;}.skm-card-desc-empty{color:var(--skm-text-3);font-style:italic;}.skm-card-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:10px;border-top:1px solid var(--skm-border);min-height:40px;}.skm-state{display:inline-flex;align-items:center;gap:6px;min-width:0;color:var(--skm-text-3);font-size:12px;font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.skm-state-dot{width:6px;height:6px;border-radius:50%;background:var(--skm-text-3);flex-shrink:0;}.skm-state-on{color:var(--skm-green);}.skm-state-on .skm-state-dot{background:var(--skm-green);}.skm-switch{position:relative;display:inline-flex;align-items:center;flex:0 0 auto;width:36px;height:21px;padding:2px;border:0;border-radius:999px;background:var(--skm-card-3);transition:background .16s ease,opacity .16s ease;}.skm-switch::after{content:"";display:block;width:17px;height:17px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(15,23,42,.24);transition:transform .16s ease;}.skm-switch[aria-checked="true"]{background:var(--skm-primary);}.skm-switch[aria-checked="true"]::after{transform:translateX(15px);}.skm-switch:disabled{opacity:.5;}.skm-switch-busy::after{opacity:.6;}.skm-skeleton{min-height:176px;border:1px solid var(--skm-border);border-radius:var(--skm-radius-lg);background:var(--skm-card);padding:17px;overflow:hidden;position:relative;}.skm-skeleton::after{content:"";position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--skm-card-2) 78%,transparent),transparent);animation:skm-shimmer 1.4s infinite;}@keyframes skm-shimmer{to{transform:translateX(100%);}}.skm-sk-row{display:flex;gap:11px;align-items:center;margin-bottom:16px;}.skm-sk-block{height:10px;border-radius:5px;background:var(--skm-card-2);}.skm-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:58px 20px 64px;}.skm-empty-graphic{display:inline-flex;align-items:center;justify-content:center;width:68px;height:68px;border-radius:20px;background:var(--skm-card-2);color:var(--skm-text-3);margin-bottom:16px;}.skm-empty-title{margin:0 0 6px;font-size:15px;font-weight:700;}.skm-empty-text{margin:0 0 18px;max-width:360px;color:var(--skm-text-2);font-size:13px;line-height:1.65;}.skm-overlay{position:fixed;inset:0;z-index:1100;display:flex;background:var(--skm-mask);backdrop-filter:blur(2px);animation:skm-fade .15s ease-out;}.skm-overlay-install{align-items:center;justify-content:center;padding:20px;z-index:1200;}.skm-overlay-detail{justify-content:flex-end;}.skm-overlay-confirm{z-index:1300;align-items:center;justify-content:center;padding:20px;}@keyframes skm-fade{from{opacity:0;}to{opacity:1;}}@keyframes skm-slide{from{transform:translateX(26px);opacity:.6;}to{transform:translateX(0);opacity:1;}}@keyframes skm-pop{from{transform:translateY(8px) scale(.985);opacity:0;}to{transform:translateY(0) scale(1);opacity:1;}}.skm-dialog{width:100%;max-width:520px;max-height:calc(100vh - 40px);overflow:auto;border-radius:18px;background:var(--skm-card);border:1px solid var(--skm-border);box-shadow:0 22px 70px rgba(8,15,32,.26);animation:skm-pop .18s ease-out;}.skm-confirm{width:100%;max-width:420px;border-radius:16px;background:var(--skm-card);border:1px solid var(--skm-border);box-shadow:0 22px 70px rgba(8,15,32,.30);padding:22px;animation:skm-pop .18s ease-out;}.skm-dialog-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:20px 22px 0;}.skm-dialog-title-wrap{display:flex;gap:12px;align-items:flex-start;min-width:0;}.skm-dialog-icon{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:36px;height:36px;border-radius:11px;background:color-mix(in srgb,var(--skm-primary) 12%,transparent);color:var(--skm-primary);}.skm-dialog-icon-danger{background:color-mix(in srgb,var(--skm-red) 10%,transparent);color:var(--skm-red);}.skm-dialog-title{margin:0;font-size:17px;line-height:1.35;font-weight:700;}.skm-dialog-desc{margin:5px 0 0;color:var(--skm-text-2);font-size:12.5px;line-height:1.6;}.skm-x{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:30px;height:30px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--skm-text-3);}.skm-x:hover:not(:disabled){background:var(--skm-card-2);color:var(--skm-text);}.skm-dialog-body{padding:16px 22px 20px;}.skm-field-label{display:block;margin-bottom:7px;font-size:12px;font-weight:650;color:var(--skm-text-2);}.skm-path-input{width:100%;height:40px;padding:0 12px;border:1px solid var(--skm-border);border-radius:var(--skm-radius-md);background:var(--skm-bg);color:var(--skm-text);font-size:13px;}.skm-path-input::placeholder{color:var(--skm-text-3);}.skm-path-input:focus-visible{border-color:var(--skm-primary);outline:2px solid color-mix(in srgb,var(--skm-primary) 24%,transparent);outline-offset:1px;}.skm-hint{margin:8px 0 0;color:var(--skm-text-3);font-size:12px;line-height:1.55;}.skm-form-error{display:flex;align-items:flex-start;gap:7px;margin-top:12px;padding:9px 11px;border-radius:8px;background:color-mix(in srgb,var(--skm-red) 8%,transparent);color:var(--skm-red);font-size:12.5px;line-height:1.5;}.skm-notes{display:grid;gap:8px;margin:16px 0 0;padding:12px 13px;border-radius:10px;background:var(--skm-card-2);}.skm-note{display:flex;align-items:flex-start;gap:8px;color:var(--skm-text-2);font-size:12px;line-height:1.55;}.skm-note-icon{flex:0 0 auto;margin-top:2px;color:var(--skm-text-3);}.skm-dialog-foot{display:flex;align-items:center;justify-content:flex-end;gap:9px;padding:14px 22px;border-top:1px solid var(--skm-border);background:color-mix(in srgb,var(--skm-card-2) 38%,var(--skm-card));border-radius:0 0 18px 18px;}.skm-drawer{position:relative;display:flex;flex-direction:column;width:min(460px,100vw);height:100%;background:var(--skm-card);border-left:1px solid var(--skm-border);box-shadow:-16px 0 55px rgba(8,15,32,.16);animation:skm-slide .2s ease-out;}.skm-drawer-head{padding:22px 22px 16px;border-bottom:1px solid var(--skm-border);flex:0 0 auto;}.skm-drawer-head-row{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;}.skm-drawer-skill{display:flex;align-items:flex-start;gap:13px;min-width:0;}.skm-drawer-icon{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:46px;height:46px;border-radius:13px;font-size:20px;font-weight:750;line-height:1;}.skm-drawer-title-wrap{min-width:0;padding-top:1px;}.skm-drawer-name{margin:0;font-size:18px;line-height:1.35;font-weight:750;overflow-wrap:anywhere;}.skm-drawer-desc{margin:14px 0 0;color:var(--skm-text-2);font-size:13px;line-height:1.68;overflow-wrap:anywhere;white-space:pre-wrap;}.skm-drawer-desc-empty{color:var(--skm-text-3);font-style:italic;}.skm-drawer-meta{margin:14px 0 0;padding:10px 12px;border-radius:9px;background:var(--skm-card-2);color:var(--skm-text-3);font-size:11.5px;line-height:1.55;overflow-wrap:anywhere;}.skm-drawer-meta strong{color:var(--skm-text-2);font-weight:600;}.skm-drawer-body{flex:1 1 auto;min-height:0;overflow:auto;padding:18px 22px 24px;}.skm-section-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:4px;}.skm-section-title{margin:0;font-size:13px;font-weight:700;}.skm-section-count{color:var(--skm-text-3);font-size:11.5px;font-weight:500;margin-left:5px;}.skm-section-hint{margin:5px 0 13px;color:var(--skm-text-3);font-size:12px;line-height:1.55;}.skm-link-btn{padding:0;border:0;background:transparent;color:var(--skm-primary);font-size:12px;font-weight:600;white-space:nowrap;}.skm-link-btn:hover:not(:disabled){text-decoration:underline;}.skm-link-btn:disabled{opacity:.45;}.skm-conv-list{display:grid;gap:6px;}.skm-conv-row{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:10px 11px;border:1px solid var(--skm-border);border-radius:10px;background:transparent;text-align:left;transition:background .14s ease,border-color .14s ease;}.skm-conv-row:hover{background:var(--skm-card-2);border-color:var(--skm-border-strong);}.skm-conv-info{min-width:0;flex:1 1 auto;}.skm-conv-title{font-size:12.5px;font-weight:600;color:var(--skm-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.skm-conv-sub{margin-top:2px;font-size:11px;color:var(--skm-text-3);}.skm-current-chip{display:inline-flex;align-items:center;height:16px;padding:0 5px;margin-left:5px;border-radius:4px;background:color-mix(in srgb,var(--skm-primary) 11%,transparent);color:var(--skm-primary);font-size:10px;font-weight:650;vertical-align:1px;}.skm-check{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:20px;height:20px;border-radius:6px;border:1.5px solid var(--skm-border-strong);background:var(--skm-card);color:transparent;transition:background .14s ease,border-color .14s ease,color .14s ease;}.skm-check[data-checked="true"]{background:var(--skm-primary);border-color:var(--skm-primary);color:#fff;}.skm-conv-empty{padding:14px;border-radius:10px;background:var(--skm-card-2);color:var(--skm-text-2);font-size:12.5px;}.skm-drawer-foot{flex:0 0 auto;padding:14px 22px 18px;border-top:1px solid var(--skm-border);background:var(--skm-card);}.skm-danger-zone{display:flex;flex-direction:column;gap:8px;}.skm-danger-title{display:flex;align-items:center;gap:6px;color:var(--skm-text-2);font-size:11.5px;font-weight:650;}.skm-danger-note{margin:0;color:var(--skm-text-3);font-size:11.5px;line-height:1.55;}.skm-readonly-note{display:flex;align-items:flex-start;gap:8px;padding:10px 11px;border-radius:9px;background:var(--skm-card-2);color:var(--skm-text-2);font-size:12px;line-height:1.55;}.skm-confirm-icon{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:color-mix(in srgb,var(--skm-red) 10%,transparent);color:var(--skm-red);margin-bottom:13px;}.skm-confirm-title{margin:0 0 8px;font-size:17px;font-weight:750;line-height:1.4;overflow-wrap:anywhere;}.skm-confirm-text{margin:0;color:var(--skm-text-2);font-size:13px;line-height:1.7;}.skm-confirm-target{margin:13px 0 0;padding:10px 12px;border-radius:9px;background:var(--skm-card-2);color:var(--skm-text);font-size:12px;line-height:1.55;overflow-wrap:anywhere;}.skm-confirm-actions{display:flex;justify-content:flex-end;gap:9px;margin-top:20px;}.skm-toast{position:fixed;z-index:1500;left:50%;bottom:26px;transform:translateX(-50%);display:flex;align-items:flex-start;gap:9px;max-width:min(520px,calc(100vw - 32px));padding:11px 15px;border-radius:11px;background:var(--skm-text);color:var(--skm-bg);font-size:13px;font-weight:550;line-height:1.5;box-shadow:0 12px 38px rgba(8,15,32,.25);animation:skm-pop .18s ease-out;}.skm-toast-error{background:var(--skm-red);color:#fff;}.skm-toast-icon{display:inline-flex;flex:0 0 auto;margin-top:1px;}.skm-toast-msg{overflow-wrap:anywhere;}.skm-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}@media (max-width:780px){.skm-page{padding:22px 18px 50px;}.skm-title{font-size:24px;}.skm-toolbar{align-items:stretch;}.skm-conversation-wrap{flex-basis:100%;}.skm-search{flex-basis:100%;max-width:none;}.skm-grid{grid-template-columns:repeat(auto-fill,minmax(220px,1fr));}}@media (max-width:480px){.skm-grid{grid-template-columns:1fr;}.skm-header-actions{width:100%;}.skm-header-actions .skm-btn-primary{flex:1 1 auto;}.skm-segmented{width:100%;justify-content:space-between;}.skm-seg{flex:1 1 0;justify-content:center;}.skm-drawer-head{padding:18px 18px 14px;}.skm-drawer-body{padding:16px 18px 20px;}.skm-drawer-foot{padding:12px 18px 16px;}}@media (prefers-reduced-motion:reduce){.skm-root *,.skm-root *::before,.skm-root *::after{animation-duration:.001ms !important;transition-duration:.001ms !important;}}`

    const FOCUSABLE = 'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])'
    const SOURCES = [['bundled', '内置'], ['project', '项目'], ['plugin', '插件'], ['user', '用户预置'], ['runtime', '运行时']]

    function Icon({ name, size = 16, className = '', strokeWidth = 1.8 }) {
      const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', className }
      const paths = {
        grid: [['rect', { x: 3.5, y: 3.5, width: 7, height: 7, rx: 1.8 }], ['rect', { x: 13.5, y: 3.5, width: 7, height: 7, rx: 1.8 }], ['rect', { x: 3.5, y: 13.5, width: 7, height: 7, rx: 1.8 }], ['rect', { x: 13.5, y: 13.5, width: 7, height: 7, rx: 1.8 }]],
        search: [['circle', { cx: 11, cy: 11, r: 6.5 }], ['path', { d: 'm16 16 4.2 4.2' }]],
        plus: [['path', { d: 'M12 5v14M5 12h14' }]],
        refresh: [['path', { d: 'M20 7v5h-5' }], ['path', { d: 'M4.7 9.5A8 8 0 0 1 19 9l1 3' }], ['path', { d: 'M4 17v-5h5' }], ['path', { d: 'M19.3 14.5A8 8 0 0 1 5 15l-1-3' }]],
        chevron: [['path', { d: 'm7 9.5 5 5 5-5' }]],
        close: [['path', { d: 'm6 6 12 12M18 6 6 18' }]],
        check: [['path', { d: 'm5 12.5 4.5 4.5L19 7.5', strokeWidth: 2.3 }]],
        trash: [['path', { d: 'M4 7h16M9.5 7V4.5h5V7M6.5 7l.8 12.5h9.4L17.5 7M10 11v5M14 11v5' }]],
        folder: [['path', { d: 'M3.5 7.2A2.2 2.2 0 0 1 5.7 5h4l2 2.2h6.6a2.2 2.2 0 0 1 2.2 2.2v7.4a2.2 2.2 0 0 1-2.2 2.2H5.7a2.2 2.2 0 0 1-2.2-2.2V7.2Z' }]],
        chat: [['path', { d: 'M20 11.5a7.6 7.6 0 0 1-8 7.5 8.3 8.3 0 0 1-3.5-.8L4 20l1.1-3.7A7.2 7.2 0 0 1 3.8 11.5a7.7 7.7 0 0 1 8-7.5 7.7 7.7 0 0 1 8.2 7.5Z' }]],
        shield: [['path', { d: 'M12 3.5 19 6.2v5.4c0 4.2-2.8 7.4-7 8.9-4.2-1.5-7-4.7-7-8.9V6.2L12 3.5Z' }]],
        alert: [['path', { d: 'M12 4.5 21 19.5H3L12 4.5Z' }], ['path', { d: 'M12 9.5v4.5M12 17h.01', strokeWidth: 2 }]],
      }
      return h('svg', p, ...(paths[name] || []).map(([tag, props], key) => h(tag, { ...props, key })))
    }

    function colorFor(name) {
      let hash = 0
      for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0
      return ICON_COLORS[hash % ICON_COLORS.length]
    }
    function initialsFor(name) {
      const words = String(name).split('-').filter(Boolean)
      return (words.length > 1 ? words[0][0] + words[1][0] : String(name || '?').slice(0, 2)).toUpperCase()
    }
    const iconStyle = (name) => { const color = colorFor(name); return { background: `color-mix(in srgb, ${color} 14%, transparent)`, color } }
    const isInstalled = (s) => s.origin === 'installed' || (s.origin === undefined && Boolean(s.canUninstall))
    const describe = (s) => s.descriptionZh || s.description || ''
    const sessionTitle = (s) => s.displayTitle || s.title || '未命名对话'
    const isMainView = (s) => (s?.retainedBy?.mainView ?? 0) > 0
    const timeOf = (s) => { const n = typeof s?.updatedAt === 'number' ? s.updatedAt : Date.parse(s?.updatedAt); return Number.isFinite(n) ? n : 0 }

    function sourceLabel(skill) {
      if (isInstalled(skill)) return ''
      const source = String(skill.source || ''), hit = SOURCES.find(([key]) => source.includes(key))
      return hit ? hit[1] : '系统'
    }
    function readSessionSnapshot(ctx) {
      try {
        const value = ctx.sessions?.list?.getSnapshot?.()
        if (value && Array.isArray(value.ids) && value.byId) return value
      } catch {}
      return { ids: [], byId: {} }
    }
    async function api(action, payload) {
      let response
      try {
        response = await fetch(`${API}/${action}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload || {}) })
      } catch { throw new Error('无法连接到 DSH，请确认插件仍在运行') }
      const json = await response.json().catch(() => null)
      if (!response.ok || json?.ok !== true) throw new Error(json?.error || `请求失败（${response.status}）`)
      return json
    }

    // Shared modal behavior: initial focus, focus loop, Escape handling, and focus restore.
    function useDialog(ref, onClose, active = true, initial = null) {
      const close = useRef(onClose)
      close.current = onClose
      useEffect(() => {
        if (!active) return undefined
        const root = ref.current, previous = document.activeElement
        const items = () => [...root.querySelectorAll(FOCUSABLE)]
        const start = initial?.current || items()[0] || root
        start.focus()
        const onKey = (event) => {
          if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close.current?.(); return }
          if (event.key !== 'Tab') return
          const list = items(), last = list.length - 1, index = list.indexOf(document.activeElement)
          if (!list.length) { event.preventDefault(); return }
          if (index < 0 || (!event.shiftKey && index === last) || (event.shiftKey && index === 0)) {
            event.preventDefault()
            list[event.shiftKey ? last : 0].focus()
          }
        }
        document.addEventListener('keydown', onKey, true)
        return () => {
          document.removeEventListener('keydown', onKey, true)
          if (previous?.isConnected) previous.focus?.()
        }
      }, [active])
      return ref
    }

    const Switch = ({ checked, onChange, disabled, busy, label }) => h('button', {
      type: 'button', role: 'switch', 'aria-checked': checked, 'aria-label': label, 'aria-busy': busy || undefined,
      disabled: disabled || busy, className: 'skm-switch' + (busy ? ' skm-switch-busy' : ''),
      onClick: (event) => { event.stopPropagation(); onChange(!checked) },
    })

    function Badges({ skill, detail = false }) {
      const installed = isInstalled(skill), subtype = sourceLabel(skill)
      const available = skill.invocation?.modelInvocable !== false || skill.invocation?.userInvocable !== false
      return h('div', { className: 'skm-badges' },
        h('span', { className: 'skm-badge ' + (installed ? 'skm-badge-installed' : 'skm-badge-builtin') }, installed ? '我安装的' : 'DSH 自带'),
        subtype ? h('span', { className: 'skm-badge' }, subtype) : null,
        !available ? h('span', { className: 'skm-badge' }, detail ? '仅出现在目录' : '仅目录') : detail ? h('span', { className: 'skm-badge' }, '可在对话中使用') : null,
      )
    }

    function SkillCard({ skill, enabled, onToggle, onDetails, busy, hasSession }) {
      const description = describe(skill)
      return h('article', { className: 'skm-card' },
        h('div', { className: 'skm-card-top' },
          h('div', { className: 'skm-skill-icon', style: iconStyle(skill.name), 'aria-hidden': 'true' }, initialsFor(skill.name)),
          h('div', { className: 'skm-skill-meta' }, h('h3', { className: 'skm-skill-name', title: skill.name }, skill.name), h(Badges, { skill })),
        ),
        h('p', { className: 'skm-card-desc' + (description ? '' : ' skm-card-desc-empty') }, description || '这个 Skill 还没有写描述。'),
        h('div', { className: 'skm-card-foot' },
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '4px' } },
            h('button', { type: 'button', className: 'skm-btn skm-btn-ghost', style: { minHeight: '28px', padding: '0 7px', fontSize: '12px' }, onClick: onDetails }, '详情'),
            h('span', { className: 'skm-state' + (enabled ? ' skm-state-on' : ''), title: hasSession ? (enabled ? '当前选中的对话可以使用' : '当前选中的对话已关闭') : '还没有可选的对话' },
              h('span', { className: 'skm-state-dot' }), hasSession ? (enabled ? '已开启' : '已关闭') : '未选对话'),
          ),
          h(Switch, { checked: enabled, onChange: onToggle, busy, disabled: !hasSession, label: `${enabled ? '关闭' : '开启'} ${skill.name} 在当前对话中的使用` }),
        ),
      )
    }

    function InstallDialog({ onClose, onInstalled, notify }) {
      const [sourcePath, setSourcePath] = useState('')
      const [error, setError] = useState('')
      const [installing, setInstalling] = useState(false)
      const dialogRef = useRef(null), inputRef = useRef(null)
      useDialog(dialogRef, () => { if (!installing) onClose() }, true, inputRef)
      async function submit(event) {
        event?.preventDefault()
        const input = sourcePath.trim().replace(/^"(.*)"$/, '$1').trim()
        if (!input) { setError('请先填写 Skill 文件夹或 SKILL.md 的路径'); inputRef.current?.focus(); return }
        if (installing) return
        setInstalling(true); setError('')
        try {
          const next = await api('install', { sourcePath: input })
          notify(next.notice || 'Skill 已安装', 'success')
          onInstalled(next)
        } catch (err) { setError(err.message || '安装失败') }
        finally { setInstalling(false) }
      }
      const notes = [
        ['folder', '文件夹内需要有 SKILL.md，name 使用小写字母、数字和连字符。'],
        ['chat', '安装后默认不启用；每个对话需要手动开启，只有明确开启的对话才可以使用。'],
        ['shield', '同名 Skill 已存在时不会覆盖，避免误改你已有的技能。'],
      ]
      return h('div', { className: 'skm-overlay skm-overlay-install', role: 'presentation', onMouseDown: (e) => { if (e.target === e.currentTarget && !installing) onClose() } },
        h('form', { ref: dialogRef, tabIndex: -1, className: 'skm-dialog', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'skm-install-title', onSubmit: submit, noValidate: true },
          h('div', { className: 'skm-dialog-head' },
            h('div', { className: 'skm-dialog-title-wrap' },
              h('span', { className: 'skm-dialog-icon' }, h(Icon, { name: 'plus', size: 18, strokeWidth: 2 })),
              h('div', null, h('h2', { className: 'skm-dialog-title', id: 'skm-install-title' }, '安装 Skill'), h('p', { className: 'skm-dialog-desc' }, '把一个本地 Skill 文件夹收进你的 Skill 库。')),
            ),
            h('button', { type: 'button', className: 'skm-x', 'aria-label': '关闭安装窗口', disabled: installing, onClick: onClose }, h(Icon, { name: 'close', size: 18 })),
          ),
          h('div', { className: 'skm-dialog-body' },
            h('label', { className: 'skm-field-label', htmlFor: 'skm-install-path' }, 'Skill 文件夹路径'),
            h('input', {
              id: 'skm-install-path', ref: inputRef, className: 'skm-path-input', type: 'text', value: sourcePath,
              placeholder: '例如 D:\\MySkills\\my-skill（也可填 …\\SKILL.md）', spellCheck: false, autoComplete: 'off', disabled: installing,
              'aria-invalid': error ? 'true' : undefined, 'aria-describedby': 'skm-install-hint',
              onChange: (event) => { setSourcePath(event.target.value); if (error) setError('') },
            }),
            h('p', { className: 'skm-hint', id: 'skm-install-hint' }, '会读取 SKILL.md 里的 name，并把整个文件夹复制到个人 Skill 目录；原文件夹不会被移动。'),
            h('div', { className: 'skm-notes' }, notes.map(([icon, content]) => h('div', { className: 'skm-note', key: icon },
              h('span', { className: 'skm-note-icon' }, h(Icon, { name: icon, size: 14 })), h('span', null, content)))),
            error ? h('div', { className: 'skm-form-error', role: 'alert' }, h(Icon, { name: 'alert', size: 15 }), h('span', null, error)) : null,
          ),
          h('div', { className: 'skm-dialog-foot' },
            h('button', { type: 'button', className: 'skm-btn', disabled: installing, onClick: onClose }, '取消'),
            h('button', { type: 'submit', className: 'skm-btn skm-btn-primary', disabled: installing },
              h(Icon, { name: installing ? 'refresh' : 'plus', size: 15, className: installing ? 'skm-spin' : '' }), installing ? '正在安装…' : '安装'),
          ),
        ),
      )
    }

    function ConfirmUninstall({ skill, onCancel, onConfirm, busy, error }) {
      const dialogRef = useRef(null)
      useDialog(dialogRef, () => { if (!busy) onCancel() })
      const close = (event) => { if (event.target === event.currentTarget && !busy) onCancel() }
      return h('div', { className: 'skm-overlay skm-overlay-confirm', role: 'presentation', onMouseDown: close },
        h('div', { ref: dialogRef, tabIndex: -1, className: 'skm-confirm', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'skm-confirm-title', 'aria-describedby': 'skm-confirm-text' },
          h('div', { className: 'skm-confirm-icon' }, h(Icon, { name: 'trash', size: 19 })),
          h('h2', { className: 'skm-confirm-title', id: 'skm-confirm-title' }, `卸载「${skill.name}」？`),
          h('p', { className: 'skm-confirm-text', id: 'skm-confirm-text' }, '卸载后会从所有对话的启用清单中移除，并删除本地安装副本。这个操作无法撤销。'),
          h('div', { className: 'skm-confirm-target' }, h('div', null, '将删除：'), h('div', { style: { marginTop: '3px', fontWeight: 600 } }, skill.path || `~/.dsh/skills/${skill.name}`)),
          error ? h('div', { className: 'skm-form-error', role: 'alert' }, h(Icon, { name: 'alert', size: 15 }), h('span', null, error)) : null,
          h('div', { className: 'skm-confirm-actions' },
            h('button', { type: 'button', className: 'skm-btn', disabled: busy, onClick: onCancel }, '取消'),
            h('button', { type: 'button', className: 'skm-btn skm-btn-danger', disabled: busy, onClick: onConfirm },
              h(Icon, { name: busy ? 'refresh' : 'trash', size: 15, className: busy ? 'skm-spin' : '' }), busy ? '正在卸载…' : '确认卸载'),
          ),
        ),
      )
    }

    function DetailDrawer({ skill, sessions, currentSessionId, enabledFor, pending, onToggleSession, onToggleAll, onClose, onUninstall }) {
      const [confirming, setConfirming] = useState(false)
      const [uninstalling, setUninstalling] = useState(false)
      const [uninstallError, setUninstallError] = useState('')
      const drawerRef = useRef(null)
      useDialog(drawerRef, onClose, !confirming)
      useEffect(() => { setConfirming(false); setUninstalling(false); setUninstallError('') }, [skill.name])
      const description = describe(skill), enabledCount = sessions.reduce((n, item) => n + (enabledFor(item.id).has(skill.name) ? 1 : 0), 0), hasPending = Object.keys(pending).length > 0
      async function confirmUninstall() {
        if (uninstalling) return
        setUninstalling(true); setUninstallError('')
        try { await onUninstall(skill.name) }
        catch (err) { setUninstallError(err.message || '卸载失败') }
        finally { setUninstalling(false) }
      }
      return h('div', { className: 'skm-overlay skm-overlay-detail', role: 'presentation', onMouseDown: (e) => { if (e.target === e.currentTarget) onClose() } },
        h('aside', { ref: drawerRef, tabIndex: -1, className: 'skm-drawer', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'skm-detail-title' },
          h('div', { className: 'skm-drawer-head' },
            h('div', { className: 'skm-drawer-head-row' },
              h('div', { className: 'skm-drawer-skill' },
                h('div', { className: 'skm-drawer-icon', style: iconStyle(skill.name), 'aria-hidden': 'true' }, initialsFor(skill.name)),
                h('div', { className: 'skm-drawer-title-wrap' }, h('h2', { className: 'skm-drawer-name', id: 'skm-detail-title' }, skill.name), h(Badges, { skill, detail: true })),
              ),
              h('button', { type: 'button', className: 'skm-x', 'aria-label': '关闭 Skill 详情', onClick: onClose }, h(Icon, { name: 'close', size: 19 })),
            ),
            h('p', { className: 'skm-drawer-desc' + (description ? '' : ' skm-drawer-desc-empty') }, description || '这个 Skill 还没有写描述。'),
            skill.path ? h('div', { className: 'skm-drawer-meta' }, h('strong', null, '来源位置：'), skill.path) : null,
          ),
          h('div', { className: 'skm-drawer-body' },
            h('div', { className: 'skm-section-head' },
              h('div', null, h('h3', { className: 'skm-section-title' }, '在此对话启用', h('span', { className: 'skm-section-count' }, `${enabledCount} / ${sessions.length}`))),
              sessions.length > 0 ? h('div', { style: { display: 'flex', gap: '10px' } },
                h('button', { type: 'button', className: 'skm-link-btn', disabled: enabledCount === sessions.length || hasPending, onClick: () => onToggleAll(true) }, '全部开启'),
                h('button', { type: 'button', className: 'skm-link-btn', disabled: enabledCount === 0 || hasPending, onClick: () => onToggleAll(false) }, '全部关闭'),
              ) : null,
            ),
            h('p', { className: 'skm-section-hint' }, '勾选的对话可以使用这个 Skill；未勾选只是关闭，不会卸载。'),
            sessions.length === 0
              ? h('div', { className: 'skm-conv-empty' }, '还没有可以选择的对话。先创建一个对话，再回来决定哪些对话需要使用它。')
              : h('div', { className: 'skm-conv-list', role: 'group', 'aria-label': '选择可以使用此 Skill 的对话' },
                sessions.map((item) => {
                  const checked = enabledFor(item.id).has(skill.name), busy = Boolean(pending[item.id + '::' + skill.name])
                  return h('button', {
                    key: item.id, type: 'button', className: 'skm-conv-row', role: 'checkbox', 'aria-checked': checked, 'aria-busy': busy || undefined, disabled: busy,
                    onClick: () => onToggleSession(skill.name, !checked, item.id),
                  },
                    h('span', { className: 'skm-conv-info' },
                      h('span', { className: 'skm-conv-title' }, sessionTitle(item.summary), item.id === currentSessionId ? h('span', { className: 'skm-current-chip' }, '当前') : null),
                      h('span', { className: 'skm-conv-sub' }, busy ? '正在保存…' : checked ? '此对话已开启' : '此对话已关闭'),
                    ),
                    h('span', { className: 'skm-check', 'data-checked': checked, 'aria-hidden': 'true' },
                      busy ? h(Icon, { name: 'refresh', size: 13, className: 'skm-spin' }) : checked ? h(Icon, { name: 'check', size: 13 }) : null),
                  )
                }),
              ),
          ),
          h('div', { className: 'skm-drawer-foot' },
            skill.canUninstall
              ? h('div', { className: 'skm-danger-zone' },
                h('div', { className: 'skm-danger-title' }, h(Icon, { name: 'trash', size: 13 }), '卸载这个 Skill'),
                h('p', { className: 'skm-danger-note' }, '会从所有对话的启用清单中移除并删除本地安装副本。此操作不可撤销。'),
                h('button', { type: 'button', className: 'skm-btn skm-btn-danger-outline', onClick: () => { setUninstallError(''); setConfirming(true) } },
                  h(Icon, { name: 'trash', size: 15 }), '卸载此 Skill…'),
              )
              : h('div', { className: 'skm-readonly-note' }, h(Icon, { name: 'shield', size: 15 }), h('span', null, '这是 DSH 自带的 Skill，可以在这里开关，但不能卸载。')),
          ),
        ),
        confirming ? h(ConfirmUninstall, { skill, busy: uninstalling, error: uninstallError, onCancel: () => { if (!uninstalling) setConfirming(false) }, onConfirm: confirmUninstall }) : null,
      )
    }

    function Panel({ ctx, tracker }) {
      const [snapshot, setSnapshot] = useState(() => readSessionSnapshot(ctx))
      const [pickedSession, setPickedSession] = useState(null)
      const [data, setData] = useState(null)
      const [loading, setLoading] = useState(true)
      const [refreshing, setRefreshing] = useState(false)
      const [loadError, setLoadError] = useState('')
      const [query, setQuery] = useState('')
      const [filter, setFilter] = useState('all')
      const [pending, setPending] = useState({})
      const [installOpen, setInstallOpen] = useState(false)
      const [detailName, setDetailName] = useState(null)
      const [toast, setToast] = useState(null)
      const aliveRef = useRef(true), toastTimer = useRef(null), refreshingRef = useRef(false), pendingRef = useRef({}), versionRef = useRef(0)

      useEffect(() => {
        aliveRef.current = true
        const list = ctx.sessions?.list
        if (!list || typeof list.subscribe !== 'function') return () => { aliveRef.current = false }
        const update = () => setSnapshot(readSessionSnapshot(ctx))
        let off
        try { off = list.subscribe(update) } catch {}
        update()
        return () => { aliveRef.current = false; if (typeof off === 'function') { try { off() } catch {} } }
      }, [ctx])

      useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current) }, [])

      const notify = useCallback((message, type = 'success') => {
        if (!message || !aliveRef.current) return
        if (toastTimer.current) clearTimeout(toastTimer.current)
        setToast({ message, type })
        toastTimer.current = setTimeout(() => { if (aliveRef.current) setToast(null) }, type === 'error' ? 5200 : 3800)
      }, [])

      const commit = useCallback((next) => {
        if (!aliveRef.current) return
        versionRef.current += 1
        setData(next); setLoadError('')
      }, [])

      const load = useCallback(async (silent = false) => {
        if (refreshingRef.current) return
        refreshingRef.current = true
        const version = versionRef.current
        if (!silent) setLoading(true)
        setRefreshing(true)
        try {
          const next = await api('state')
          if (aliveRef.current && version === versionRef.current) { setData(next); setLoadError('') }
        } catch (err) {
          if (aliveRef.current && version === versionRef.current) setLoadError(err.message || '读取 Skill 列表失败')
        } finally {
          refreshingRef.current = false
          if (aliveRef.current) { setLoading(false); setRefreshing(false) }
        }
      }, [])

      useEffect(() => {
        load(false)
        const timer = setInterval(() => { if (typeof document === 'undefined' || document.visibilityState === 'visible') load(true) }, 8000)
        const onFocus = () => load(true)
        window.addEventListener('focus', onFocus)
        return () => { clearInterval(timer); window.removeEventListener('focus', onFocus) }
      }, [load])

      const tracked = tracker.get()
      const rootSessions = useMemo(() => {
        const list = (snapshot.ids || []).flatMap((id) => {
          const summary = snapshot.byId?.[id]
          return summary && !summary.parentId ? [{ id, summary }] : []
        }).sort((a, b) => timeOf(b.summary) - timeOf(a.summary))
        const preferred = list.find((item) => isMainView(item.summary))?.id || tracked
        const index = list.findIndex((item) => item.id === preferred)
        if (index > 0) list.unshift(list.splice(index, 1)[0])
        return list
      }, [snapshot, tracked])
      const currentSessionId = pickedSession && rootSessions.some((item) => item.id === pickedSession) ? pickedSession : rootSessions[0]?.id || null
      const currentSummary = currentSessionId ? snapshot.byId?.[currentSessionId] : null
      const currentTitle = currentSummary ? sessionTitle(currentSummary) : '还没有对话'
      const enabledFor = useCallback((sessionId) => new Set(data?.enabledBySession?.[sessionId] || []), [data])
      const currentEnabled = useMemo(() => enabledFor(currentSessionId || ''), [enabledFor, currentSessionId])
      const skills = data?.skills || []
      const onCount = currentSessionId ? skills.reduce((n, s) => n + (currentEnabled.has(s.name) ? 1 : 0), 0) : 0
      const offCount = currentSessionId ? skills.length - onCount : 0
      const installedCount = skills.reduce((n, s) => n + (isInstalled(s) ? 1 : 0), 0), builtinCount = skills.length - installedCount
      const filters = [['all', '全部', skills.length], ['builtin', 'DSH 自带', builtinCount], ['installed', '我安装的', installedCount], ['on', '已开启', onCount], ['off', '已关闭', offCount]]

      const filtered = useMemo(() => {
        const needle = query.trim().toLowerCase()
        return skills.filter((skill) => {
          if (needle && ![skill.name, skill.description, skill.descriptionZh].filter(Boolean).join(' ').toLowerCase().includes(needle)) return false
          if (filter === 'builtin' || filter === 'installed') return isInstalled(skill) === (filter === 'installed')
          if (filter === 'on' || filter === 'off') return Boolean(currentSessionId) && currentEnabled.has(skill.name) === (filter === 'on')
          return true
        })
      }, [skills, query, filter, currentSessionId, currentEnabled])

      const detailSkill = detailName ? skills.find((skill) => skill.name === detailName) || null : null
      useEffect(() => { if (detailName && data && !detailSkill) setDetailName(null) }, [data, detailName, detailSkill])
      useEffect(() => { if (!currentSessionId && (filter === 'on' || filter === 'off')) setFilter('all') }, [currentSessionId, filter])
      useEffect(() => {
        if (!installOpen && !detailSkill) return undefined
        const previous = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => { document.body.style.overflow = previous }
      }, [installOpen, detailSkill])

      const setBusy = useCallback((key, busy) => {
        const next = { ...pendingRef.current }
        if (busy) next[key] = true; else delete next[key]
        pendingRef.current = next
        if (aliveRef.current) setPending(next)
      }, [])

      const toggleSkill = useCallback(async (skillName, enabled, targetSessionId = currentSessionId) => {
        if (!targetSessionId) { notify('请先选择一个对话', 'error'); return }
        const key = targetSessionId + '::' + skillName
        if (pendingRef.current[key]) return
        setBusy(key, true)
        try {
          const next = await api('toggle', { sessionId: targetSessionId, skillName, enabled })
          commit(next)
          if (next.notice) notify(next.notice, 'success')
        } catch (err) { notify(err.message || '保存开关失败', 'error') }
        finally { setBusy(key, false) }
      }, [currentSessionId, notify, commit, setBusy])

      const toggleAllInDrawer = useCallback(async (enabled) => {
        if (!detailSkill) return
        const targets = rootSessions.filter((item) => enabledFor(item.id).has(detailSkill.name) !== enabled).map((item) => item.id)
        for (const target of targets) await toggleSkill(detailSkill.name, enabled, target)
      }, [detailSkill, rootSessions, enabledFor, toggleSkill])

      const onInstalled = useCallback((next) => { if (!aliveRef.current) return; commit(next); setInstallOpen(false) }, [commit])
      const uninstallSkill = useCallback(async (name) => {
        const next = await api('uninstall', { skillName: name })
        if (!aliveRef.current) return
        notify(next.notice || `已卸载「${name}」`, 'success'); commit(next); setDetailName(null)
      }, [notify, commit])
      const clearFilters = () => { setQuery(''); setFilter('all') }

      const skeleton = h('div', { className: 'skm-grid', 'aria-hidden': 'true' }, Array.from({ length: 8 }, (_, key) => h('div', { key, className: 'skm-skeleton' },
        h('div', { className: 'skm-sk-row' },
          h('div', { className: 'skm-sk-block', style: { width: '38px', height: '38px', borderRadius: '11px' } }),
          h('div', { style: { flex: 1 } }, h('div', { className: 'skm-sk-block', style: { width: '58%', marginBottom: '8px' } }), h('div', { className: 'skm-sk-block', style: { width: '34%' } }))),
        h('div', { className: 'skm-sk-block', style: { width: '100%', marginBottom: '8px' } }),
        h('div', { className: 'skm-sk-block', style: { width: '84%', marginBottom: '8px' } }),
        h('div', { className: 'skm-sk-block', style: { width: '46%' } }),
      )))

      return h('div', { className: 'skm-root' },
        h('style', null, CSS),
        h('div', { className: 'skm-page' },
          h('header', { className: 'skm-header' },
            h('div', { className: 'skm-heading' },
              h('div', { className: 'skm-title-row' }, h('h1', { className: 'skm-title' }, 'Skills'), data ? h('div', { className: 'skm-title-counts' },
                h('span', { className: 'skm-total' }, `共发现 ${skills.length}`),
                h('span', { className: 'skm-total skm-total-builtin' }, `DSH 自带 ${builtinCount}`),
                h('span', { className: 'skm-total skm-total-installed' }, `我安装的 ${installedCount}`),
              ) : null),
              h('p', { className: 'skm-subtitle' }, '集中管理 DSH 自带的技能和你自己安装的技能，为每个对话单独决定开启或关闭。'),
            ),
            h('div', { className: 'skm-header-actions' },
              h('button', { type: 'button', className: 'skm-btn skm-btn-icon', title: '刷新 Skill 列表', 'aria-label': '刷新 Skill 列表', disabled: refreshing, onClick: () => load(true) },
                h(Icon, { name: 'refresh', size: 16, className: refreshing ? 'skm-spin' : '' })),
              h('button', { type: 'button', className: 'skm-btn skm-btn-primary', onClick: () => setInstallOpen(true) }, h(Icon, { name: 'plus', size: 16, strokeWidth: 2.1 }), '安装 Skill'),
            ),
          ),
          h('div', { className: 'skm-toolbar' },
            h('div', { className: 'skm-conversation-wrap' },
              h('span', { className: 'skm-conversation-label' }, h(Icon, { name: 'chat', size: 14 }), '当前对话'),
              h('div', { className: 'skm-select-shell' },
                h('select', { className: 'skm-select', 'aria-label': '选择要设置的对话', title: currentTitle, value: currentSessionId || '', disabled: rootSessions.length === 0,
                  onChange: (event) => setPickedSession(event.target.value || null) },
                  rootSessions.length === 0 ? h('option', { value: '' }, '还没有对话') : null,
                  rootSessions.map((item) => h('option', { key: item.id, value: item.id }, sessionTitle(item.summary))),
                ),
                h('span', { className: 'skm-select-chevron' }, h(Icon, { name: 'chevron', size: 15 })),
              ),
            ),
            h('div', { className: 'skm-search' },
              h('span', { className: 'skm-search-icon' }, h(Icon, { name: 'search', size: 15 })),
              h('input', { className: 'skm-search-input', type: 'search', value: query, placeholder: '搜索名称或描述…', 'aria-label': '搜索 Skill', onChange: (e) => setQuery(e.target.value) }),
              query ? h('button', { type: 'button', className: 'skm-search-clear', 'aria-label': '清空搜索', onClick: () => setQuery('') }, h(Icon, { name: 'close', size: 14 })) : null,
            ),
            h('div', { className: 'skm-segmented', role: 'group', 'aria-label': '按来源或当前对话的开启状态筛选' },
              filters.map(([key, label, count]) => h('button', { key, type: 'button', className: 'skm-seg', 'aria-pressed': filter === key, disabled: (key === 'on' || key === 'off') && !currentSessionId, onClick: () => setFilter(key) },
                label, h('span', { className: 'skm-seg-count' }, count)))),
          ),
          loadError ? h('div', { className: 'skm-banner', role: 'alert' }, h('span', null, data ? `刷新失败：${loadError}` : loadError),
            h('button', { type: 'button', className: 'skm-btn', style: { minHeight: '30px' }, onClick: () => load(false) }, '重试')) : null,
          !data && loading ? skeleton : null,
          data && skills.length === 0 ? h('div', { className: 'skm-empty' },
            h('div', { className: 'skm-empty-graphic' }, h(Icon, { name: 'grid', size: 30, strokeWidth: 1.45 })),
            h('h2', { className: 'skm-empty-title' }, '还没有发现任何 Skill'),
            h('p', { className: 'skm-empty-text' }, '选择一个已经有 SKILL.md 的本地文件夹，把它收进你的个人 Skill 库。安装后可以在这里逐个对话开关。'),
            h('button', { type: 'button', className: 'skm-btn skm-btn-primary', onClick: () => setInstallOpen(true) }, h(Icon, { name: 'plus', size: 16, strokeWidth: 2 }), '安装第一个 Skill'),
          ) : null,
          data && skills.length > 0 && filtered.length === 0 ? h('div', { className: 'skm-empty' },
            h('div', { className: 'skm-empty-graphic' }, h(Icon, { name: 'search', size: 28, strokeWidth: 1.5 })),
            h('h2', { className: 'skm-empty-title' }, '没有找到匹配的 Skill'),
            h('p', { className: 'skm-empty-text' }, query.trim() ? `没有名称或描述包含「${query.trim()}」的 Skill。` : '当前筛选条件下没有 Skill。'),
            h('button', { type: 'button', className: 'skm-btn', onClick: clearFilters }, '清除搜索和筛选'),
          ) : null,
          data && filtered.length > 0 ? h('div', { className: 'skm-grid' }, filtered.map((skill) => h(SkillCard, {
            key: skill.name, skill, enabled: Boolean(currentSessionId) && currentEnabled.has(skill.name), hasSession: Boolean(currentSessionId),
            busy: Boolean(pending[(currentSessionId || '') + '::' + skill.name]), onToggle: (next) => toggleSkill(skill.name, next), onDetails: () => setDetailName(skill.name),
          }))) : null,
          data ? h('p', { className: 'skm-hint', style: { marginTop: '18px', textAlign: 'center' } }, '这个列表会跟随 DSH 的 Skill 目录自动刷新；也可以随时点右上角刷新。') : null,
        ),
        installOpen ? h(InstallDialog, { onClose: () => setInstallOpen(false), onInstalled, notify }) : null,
        detailSkill ? h(DetailDrawer, { skill: detailSkill, sessions: rootSessions, currentSessionId, enabledFor, pending, onToggleSession: toggleSkill, onToggleAll: toggleAllInDrawer, onClose: () => setDetailName(null), onUninstall: uninstallSkill }) : null,
        toast ? h('div', { className: 'skm-toast' + (toast.type === 'error' ? ' skm-toast-error' : ''), role: toast.type === 'error' ? 'alert' : 'status', 'aria-live': 'polite' },
          h('span', { className: 'skm-toast-icon' }, h(Icon, { name: toast.type === 'error' ? 'alert' : 'check', size: 16, strokeWidth: 2 })),
          h('span', { className: 'skm-toast-msg' }, toast.message),
        ) : null,
      )
    }

    function PanelIcon({ size = 16, active = false }) {
      const p = { x: 3.5, y: 3.5, width: 7, height: 7, rx: 2, stroke: 'currentColor', strokeWidth: 1.8 }
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true', style: { color: 'inherit', flex: '0 0 auto' } },
        h('rect', { ...p, strokeWidth: active ? 2 : 1.8, fill: active ? 'currentColor' : 'none', fillOpacity: active ? 0.16 : 0 }),
        h('rect', { ...p, x: 13.5 }), h('rect', { ...p, y: 13.5 }), h('rect', { ...p, x: 13.5, y: 13.5 }),
      )
    }

    function apply(ctx) {
      let lastActiveId = null
      const sync = () => {
        try {
          const snap = readSessionSnapshot(ctx), active = (snap.ids || []).find((id) => isMainView(snap.byId?.[id]))
          if (active) lastActiveId = active
          else if (!lastActiveId || !snap.byId?.[lastActiveId]) lastActiveId = (snap.ids || []).find((id) => !snap.byId?.[id]?.parentId) || null
        } catch {}
      }
      sync()
      let off
      try { if (typeof ctx.sessions?.list?.subscribe === 'function') off = ctx.sessions.list.subscribe(sync) } catch {}
      const tracker = { get: () => lastActiveId }
      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id: 'skill-manager', order: 2.5, label: () => 'Skills' },
        (owner = {}) => h(PanelIcon, { size: owner.size ?? 16, active: Boolean(owner.active) })))
      ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'skill-manager' }, (owner = {}) => h(Panel, { ...owner, ctx, tracker })))
      ctx.effect?.(() => () => { if (typeof off === 'function') { try { off() } catch {} } })
    }

    exports.name = 'dsh-skill-manager'
    exports.inject = ['slots', 'sessions']
    exports.apply = apply
    return module.exports
  },
})

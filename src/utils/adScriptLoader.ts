/**
 * Deduplicated & Isolated Adsterra Script Loader Utility
 *
 * Guarantees:
 * 1. `atOptions` iframe banner units (468x60, 300x250, 160x600, 160x300,
 *    320x50, 728x90) mount inside dedicated isolated same-origin iframes so
 *    concurrent banners never overwrite each other's global `atOptions` object
 *    and supplied `<script>` snippets execute verbatim without modification.
 * 2. External scripts (Native Banner, Social Bar, Popunder) are tracked in a
 *    global registry (`loadedExternalScripts`) and loaded at most once per
 *    session — zero duplicate script tags and zero repeated initialization
 *    across SPA page navigation.
 * 3. Native container nodes (`id="container-..."`) are deduplicated so the same
 *    container ID never appears twice in the DOM simultaneously, and cached
 *    cleanly across SPA route transitions.
 * 4. Network or ad-blocker script load failures trigger graceful fallback
 *    callbacks without breaking page layout or tool interactivity.
 */

const loadedExternalScripts = new Set<string>();
const loadedSingletons = new Set<string>();
const nativeContainerCache = new Map<string, HTMLElement>();

export interface MountAdOptions {
  singletonKey?: string;
  width?: number | string;
  height?: number;
  onError?: (message: string) => void;
}

export function hasRealAdCode(snippet?: string): boolean {
  if (!snippet) return false;
  const trimmed = snippet.trim();
  if (!trimmed) return false;
  const withoutComments = trimmed.replace(/<!--[\s\S]*?-->/g, '').trim();
  return (
    withoutComments.length > 0 &&
    (withoutComments.includes('<script') ||
      withoutComments.includes('<div') ||
      withoutComments.includes('<ins') ||
      withoutComments.startsWith('http://') ||
      withoutComments.startsWith('https://') ||
      withoutComments.startsWith('//'))
  );
}

/**
 * Extracts explicit numeric dimensions from an `atOptions` snippet if present,
 * falling back to the slot's configured dimensions.
 */
function parseAtOptionsDimensions(
  snippet: string,
  fallbackWidth?: number | string,
  fallbackHeight?: number
): { width: number; height: number } {
  const widthMatch = snippet.match(/['"]?width['"]?\s*:\s*(\d+)/i);
  const heightMatch = snippet.match(/['"]?height['"]?\s*:\s*(\d+)/i);

  const width = widthMatch
    ? Number(widthMatch[1])
    : typeof fallbackWidth === 'number'
      ? fallbackWidth
      : 300;
  const height = heightMatch
    ? Number(heightMatch[1])
    : typeof fallbackHeight === 'number'
      ? fallbackHeight
      : 250;

  return { width, height };
}

/**
 * Mounts an `atOptions` display banner snippet inside an isolated iframe using
 * `srcdoc`, preserving the supplied `<script>` code character-for-character
 * while preventing global `window.atOptions` collisions across multiple slots.
 */
function mountAtOptionsIframe(
  container: HTMLElement,
  snippet: string,
  options?: MountAdOptions
): () => void {
  const { width, height } = parseAtOptionsDimensions(
    snippet,
    options?.width,
    options?.height
  );

  const iframe = document.createElement('iframe');
  iframe.width = String(width);
  iframe.height = String(height);
  iframe.title = `Advertisement ${width}x${height}`;
  iframe.setAttribute('scrolling', 'no');
  iframe.setAttribute('frameborder', '0');
  iframe.setAttribute('loading', 'lazy');
  iframe.style.border = '0';
  iframe.style.overflow = 'hidden';
  iframe.style.display = 'block';
  iframe.style.width = `${width}px`;
  iframe.style.maxWidth = '100%';
  iframe.style.height = `${height}px`;
  iframe.style.background = 'transparent';

  iframe.onerror = () => {
    options?.onError?.('Advertisement frame failed to load');
  };

  // Embed the exact unmodified supplied snippet inside a clean isolated document.
  iframe.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;width:${width}px;height:${height}px;display:flex;align-items:center;justify-content:center;}</style></head><body>${snippet}</body></html>`;

  container.innerHTML = '';
  container.appendChild(iframe);

  return () => {
    if (iframe.parentNode === container) {
      container.removeChild(iframe);
    }
  };
}

/**
 * Helper to inject an external `<script>` tag into `<head>` at most once per
 * session, preserving all original attributes (`async`, `fetchpriority`,
 * `data-cfasync`, `src`, etc.) verbatim.
 */
function ensureExternalScriptLoaded(
  oldScript: HTMLScriptElement,
  onError?: (message: string) => void
): void {
  const src = oldScript.getAttribute('src');
  if (!src) return;

  if (loadedExternalScripts.has(src)) {
    return;
  }

  const existing = document.querySelector(`script[src="${src.replace(/"/g, '\\"')}"]`);
  if (existing) {
    loadedExternalScripts.add(src);
    return;
  }

  const newScript = document.createElement('script');
  Array.from(oldScript.attributes).forEach((attr) => {
    newScript.setAttribute(attr.name, attr.value);
  });
  newScript.onerror = () => {
    onError?.('External ad script unavailable or blocked');
  };

  loadedExternalScripts.add(src);
  document.head.appendChild(newScript);
}

/**
 * Mounts an official Adsterra HTML/script snippet into a dedicated slot container.
 */
export function mountAdSnippet(
  container: HTMLElement,
  snippet: string,
  options?: MountAdOptions
): () => void {
  const trimmed = snippet.trim();

  if (!hasRealAdCode(trimmed)) {
    container.innerHTML = '';
    return () => {};
  }

  // 1. Isolated iframe mount for `atOptions` fixed-size banner snippets (Units E-J)
  if (/\batOptions\s*=/.test(trimmed)) {
    return mountAtOptionsIframe(container, trimmed, options);
  }

  // 2. Direct script URL fallback
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('//')
  ) {
    if (options?.singletonKey && loadedSingletons.has(options.singletonKey)) {
      return () => {};
    }
    if (loadedExternalScripts.has(trimmed)) {
      return () => {};
    }
    const script = document.createElement('script');
    script.src = trimmed;
    script.async = true;
    script.onerror = () => {
      options?.onError?.('External ad script unavailable or blocked');
    };
    loadedExternalScripts.add(trimmed);
    if (options?.singletonKey) {
      loadedSingletons.add(options.singletonKey);
    }
    document.head.appendChild(script);
    return () => {};
  }

  // 3. Parse HTML snippet (e.g., Native Banner Unit B or External Script Units A/C)
  if (options?.singletonKey && loadedSingletons.has(options.singletonKey)) {
    return () => {};
  }

  const temp = document.createElement('div');
  temp.innerHTML = trimmed;
  const childNodes = Array.from(temp.childNodes);

  const elementNodes = childNodes.filter(
    (n) => n.nodeType === Node.ELEMENT_NODE && n.nodeName !== 'SCRIPT'
  ) as HTMLElement[];
  const scriptNodes = childNodes.filter(
    (n) => n.nodeName === 'SCRIPT'
  ) as HTMLScriptElement[];

  const attachedNativeIds: string[] = [];

  // Mount non-script containers first (e.g. `<div id="container-..."></div>`)
  if (elementNodes.length > 0) {
    container.innerHTML = '';

    for (const el of elementNodes) {
      const elId = el.getAttribute('id');
      if (elId) {
        const existingInDom = document.getElementById(elId);
        if (existingInDom && !container.contains(existingInDom)) {
          // Guard against duplicate container IDs on the same page
          options?.onError?.(
            'Native container already active elsewhere on this page'
          );
          return () => {};
        }

        const cached = nativeContainerCache.get(elId);
        if (cached) {
          container.appendChild(cached);
          attachedNativeIds.push(elId);
        } else {
          const cloned = el.cloneNode(true) as HTMLElement;
          nativeContainerCache.set(elId, cloned);
          container.appendChild(cloned);
          attachedNativeIds.push(elId);
        }
      } else {
        container.appendChild(el.cloneNode(true));
      }
    }
  }

  // Inject scripts with strict deduplication
  scriptNodes.forEach((oldScript) => {
    const src = oldScript.getAttribute('src');
    if (src) {
      ensureExternalScriptLoaded(oldScript, options?.onError);
    } else if (oldScript.textContent) {
      const inlineScript = document.createElement('script');
      Array.from(oldScript.attributes).forEach((attr) => {
        inlineScript.setAttribute(attr.name, attr.value);
      });
      inlineScript.textContent = oldScript.textContent;
      container.appendChild(inlineScript);
    }
  });

  if (options?.singletonKey) {
    loadedSingletons.add(options.singletonKey);
  }

  return () => {
    // Detach cached native container without destroying its rendered children
    // so SPA navigation back to this page restores it without re-running scripts.
    attachedNativeIds.forEach((id) => {
      const cached = nativeContainerCache.get(id);
      if (cached && cached.parentNode === container) {
        container.removeChild(cached);
      }
    });
    if (!options?.singletonKey && attachedNativeIds.length === 0) {
      container.innerHTML = '';
    }
  };
}

/**
 * Triggers Popunder strictly on a genuine user-initiated click event,
 * respecting the configured per-session frequency cap.
 */
export function triggerUserInitiatedPopunder(
  codeOrUrl: string,
  sessionCap: number
): { triggered: boolean; reason: string } {
  const capKey = 'rzk_popunder_session_count';
  const currentCount = Number(window.sessionStorage.getItem(capKey) || '0');

  if (currentCount >= Math.max(1, sessionCap)) {
    return { triggered: false, reason: 'Session frequency cap already reached.' };
  }

  if (!hasRealAdCode(codeOrUrl)) {
    return {
      triggered: false,
      reason: 'No external script configured in AD_MASTER_CODES yet.',
    };
  }

  const host = document.createElement('div');
  host.setAttribute('data-rzk-popunder-host', 'true');
  document.body.appendChild(host);
  mountAdSnippet(host, codeOrUrl, { singletonKey: 'rzk_popunder_singleton' });
  window.sessionStorage.setItem(capKey, String(currentCount + 1));

  return { triggered: true, reason: 'Script initialized on genuine user click.' };
}

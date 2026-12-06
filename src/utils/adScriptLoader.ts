/**
 * Deduplicated Adsterra Script Loader Utility
 *
 * Guarantees that:
 * 1. Official external scripts with the same `src` URL are tracked in a global
 *    registry and never loaded redundantly when navigating across SPA pages.
 * 2. Official inline scripts + container elements (e.g. `atOptions` + `invoke.js`)
 *    mount cleanly inside isolated container nodes without blocking first paint.
 * 3. Placeholder HTML comments (`<!-- ... -->`) are never executed.
 */

const loadedGlobalScripts = new Set<string>();

export function hasRealAdCode(snippet?: string): boolean {
  if (!snippet) return false;
  const trimmed = snippet.trim();
  if (!trimmed) return false;
  // Strip HTML comments to see if actual markup/scripts remain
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
 * Mounts an official Adsterra HTML/script snippet into a dedicated slot container.
 * Avoids duplicate global script loading for singleton scripts (e.g., Social Bar, Popunder).
 */
export function mountAdSnippet(
  container: HTMLElement,
  snippet: string,
  options?: { singletonKey?: string }
): () => void {
  const trimmed = snippet.trim();
  container.innerHTML = '';

  if (!hasRealAdCode(trimmed)) {
    return () => {};
  }

  // If user pasted a direct script URL instead of a full <script> tag
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('//')
  ) {
    if (options?.singletonKey && loadedGlobalScripts.has(options.singletonKey)) {
      return () => {};
    }
    const script = document.createElement('script');
    script.src = trimmed;
    script.async = true;
    container.appendChild(script);
    if (options?.singletonKey) {
      loadedGlobalScripts.add(options.singletonKey);
    }
    return () => {
      container.innerHTML = '';
    };
  }

  if (options?.singletonKey && loadedGlobalScripts.has(options.singletonKey)) {
    return () => {};
  }

  const temp = document.createElement('div');
  temp.innerHTML = trimmed;

  Array.from(temp.childNodes).forEach((node) => {
    if (node.nodeName === 'SCRIPT') {
      const oldScript = node as HTMLScriptElement;
      const src = oldScript.getAttribute('src');
      if (options?.singletonKey && src && loadedGlobalScripts.has(src)) {
        return;
      }
      const newScript = document.createElement('script');
      Array.from(oldScript.attributes).forEach((attr) => {
        newScript.setAttribute(attr.name, attr.value);
      });
      newScript.async = true;
      if (oldScript.textContent) {
        newScript.textContent = oldScript.textContent;
      }
      container.appendChild(newScript);
      if (options?.singletonKey && src) {
        loadedGlobalScripts.add(src);
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      container.appendChild(node.cloneNode(true));
    }
  });

  if (options?.singletonKey) {
    loadedGlobalScripts.add(options.singletonKey);
  }

  return () => {
    if (!options?.singletonKey) {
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
      reason: 'No official Adsterra Popunder script configured in AD_MASTER_CODES yet.',
    };
  }

  const host = document.createElement('div');
  host.setAttribute('data-rzk-popunder-host', 'true');
  document.body.appendChild(host);
  mountAdSnippet(host, codeOrUrl, { singletonKey: 'rzk_popunder_singleton' });
  window.sessionStorage.setItem(capKey, String(currentCount + 1));

  return { triggered: true, reason: 'Popunder script initialized on genuine user click.' };
}

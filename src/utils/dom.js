export const qs = (selector, scope = document) => scope.querySelector(selector);
export const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
export const create = (tag, props = {}) => Object.assign(document.createElement(tag), props);

export const on = (target, type, selectorOrHandler, handlerOrOptions, options) => {
  const isDelegate = typeof selectorOrHandler === 'string';
  const selector = isDelegate ? selectorOrHandler : null;
  const handler = isDelegate ? handlerOrOptions : selectorOrHandler;
  const opts = (isDelegate ? options : handlerOrOptions) || false;

  const listener = (event) => {
    if (!selector) return handler(event);
    const potentialTargets = qsa(selector, target);
    const targetElement = event.target.closest(selector);
    if (targetElement && potentialTargets.includes(targetElement)) {
      event.delegateTarget = targetElement;
      handler(event);
    }
  };

  target.addEventListener(type, listener, opts);
  return () => target.removeEventListener(type, listener, opts);
};

import { createPortal } from 'react-dom';

/**
 * Renders overlays and modals directly under document.body so parent CSS
 * transforms/animations (.page-transition-wrap, .reveal-block) never trap fixed positioning.
 */
export const BodyPortal = ({ children }) => {
  if (typeof document === 'undefined') return null;
  return createPortal(children, document.body);
};

export default BodyPortal;

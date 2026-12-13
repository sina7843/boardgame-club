// Hover / focus preview (design/fit SH7): a HoverLayer portal opened by its trigger. The trigger is the nearest `closest`
// ancestor (the pressable around the card) or, without one, the element that holds this component.
import { useEffect, useState, type ReactNode } from 'react';
import { HoverLayer } from '@bg/ui';

export function Preview({ children, className, closest }: { children: ReactNode; className?: string; closest?: string }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [on, setOn] = useState(false);
  const trigger = (closest && anchor?.closest<HTMLElement>(closest)) || anchor?.parentElement || null;
  useEffect(() => {
    if (!trigger) return;
    const show = () => setOn(true), hide = () => setOn(false);
    const ev: [string, () => void][] = [['mouseenter', show], ['mouseleave', hide], ['focusin', show], ['focusout', hide]];
    ev.forEach(([e, f]) => trigger.addEventListener(e, f));
    return () => ev.forEach(([e, f]) => trigger.removeEventListener(e, f));
  }, [trigger]);
  return (
    <>
      <span ref={setAnchor} hidden />
      <HoverLayer trigger={trigger} open={on} className={className}>{children}</HoverLayer>
    </>
  );
}

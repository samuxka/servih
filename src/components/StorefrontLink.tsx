import type { ComponentPropsWithoutRef } from 'react';

type StorefrontLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'onClick'> & {
  href: string;
  onNavigate: (path: string) => void;
};

export function StorefrontLink({ href, onNavigate, ...props }: StorefrontLinkProps) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onNavigate(href);
      }}
    />
  );
}

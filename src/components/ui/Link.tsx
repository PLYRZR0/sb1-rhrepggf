import { Link as RouterLink, type LinkProps } from 'react-router-dom';
import { preloadRoute } from '../../utils/preload';

export function Link({ to, children, ...props }: LinkProps) {
  const handleMouseEnter = () => {
    if (typeof to === 'string') {
      preloadRoute(to);
    }
  };

  return (
    <RouterLink
      to={to}
      onMouseEnter={handleMouseEnter}
      onFocus={handleMouseEnter}
      {...props}
    >
      {children}
    </RouterLink>
  );
}
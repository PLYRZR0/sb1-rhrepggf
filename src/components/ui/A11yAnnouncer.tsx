import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export function A11yAnnouncer() {
  const [announcement, setAnnouncement] = useState('');
  const location = useLocation();

  useEffect(() => {
    // Announce page changes
    const pageTitle = document.title;
    setAnnouncement(`Navigeerde naar ${pageTitle}`);
  }, [location]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="sr-only"
    >
      {announcement}
    </div>
  );
}
import { useState, useEffect } from 'react';

export function useScrollSpy(sectionIds: string[], offset: number = 100): string {
  const sectionKey = sectionIds.join(',');
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || '');

  useEffect(() => {
    const ids = sectionKey ? sectionKey.split(',') : [];
    if (ids.length === 0) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      for (let i = ids.length - 1; i >= 0; i--) {
        const section = document.getElementById(ids[i]);
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(ids[i]);
          return;
        }
      }
      setActiveSection(ids[0] || '');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionKey, offset]);

  return activeSection;
}

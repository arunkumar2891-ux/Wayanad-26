import { useEffect, useState } from 'react';
import { TopBar, BottomNav, type PageId } from '@/components/Navigation';
import { HomePage } from '@/pages/Home';
import { ItineraryPage } from '@/pages/Itinerary';
import { MapPage } from '@/pages/Map';
import { DestinationsPage } from '@/pages/Destinations';
import { NewYearPage } from '@/pages/NewYear';
import { ChecklistPage } from '@/pages/Checklist';
import { FamilyPage } from '@/pages/Family';
import { InfoPage } from '@/pages/Info';

const VALID: PageId[] = ['home', 'itinerary', 'map', 'destinations', 'newyear', 'checklist', 'family', 'info'];

function pageFromHash(): PageId {
  const h = window.location.hash.replace('#', '') as PageId;
  return VALID.includes(h) ? h : 'home';
}

export default function App() {
  const [page, setPage] = useState<PageId>(pageFromHash);

  useEffect(() => {
    const onHash = () => setPage(pageFromHash());
    const onNavEvent = (e: Event) => {
      const detail = (e as CustomEvent).detail as PageId;
      if (VALID.includes(detail)) {
        window.location.hash = detail;
        setPage(detail);
        window.scrollTo({ top: 0 });
      }
    };
    window.addEventListener('hashchange', onHash);
    window.addEventListener('navigate-page', onNavEvent);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('navigate-page', onNavEvent);
    };
  }, []);

  const navigate = (p: PageId) => {
    window.location.hash = p;
    setPage(p);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal dark:bg-charcoal dark:text-ivory">
      <TopBar page={page} onNavigate={navigate} />
      {page === 'home' && <HomePage onNavigate={navigate} />}
      {page === 'itinerary' && <ItineraryPage onNavigate={navigate} />}
      {page === 'map' && <MapPage />}
      {page === 'destinations' && <DestinationsPage />}
      {page === 'newyear' && <NewYearPage />}
      {page === 'checklist' && <ChecklistPage />}
      {page === 'family' && <FamilyPage />}
      {page === 'info' && <InfoPage />}
      <BottomNav page={page} onNavigate={navigate} />
    </div>
  );
}

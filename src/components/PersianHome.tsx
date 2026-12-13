import Home from '../views/Home';
import { PersianLinks } from './LinkLocale';
import { PERSIAN_HOME_HERO } from '../content/persian';
import type { ContentDocument } from '../content/site-contract';

export function PersianHome({ document, preview = false }: { document: ContentDocument; preview?: boolean }) {
  return (
    <div lang="fa" dir="rtl" className={preview ? undefined : "persian-public-home"}>
      <PersianLinks>
        <Home document={document} persianHero={PERSIAN_HOME_HERO} preview={preview} />
      </PersianLinks>
    </div>
  );
}

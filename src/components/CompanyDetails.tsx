import type { CompanyProfile } from '../content/company-profile';
import type { ContentLocale } from '../content/site-contract';

export function CompanyDetails({ profile, locale, about = false }: {
  profile?: CompanyProfile;
  locale: ContentLocale;
  about?: boolean;
}) {
  if (!profile || !(profile.legalName || profile.address || profile.email || profile.phone || (about && profile.officeRelationship))) return null;
  const fa = locale === 'fa';
  return (
    <section aria-label={fa ? 'اطلاعات رسمی شرکت' : 'Official company details'} className="space-y-2 text-sm leading-7">
      {profile.legalName && <p className="font-bold">{profile.legalName}</p>}
      {about && profile.officeRelationship && <p className="whitespace-pre-line">{profile.officeRelationship}</p>}
      <address className="space-y-1 not-italic">
        {profile.address && <p className="whitespace-pre-line">{profile.address}</p>}
        {profile.phone && <p>{fa ? 'تلفن' : 'Phone'} <a className="underline" dir="ltr" href={'tel:' + profile.phone.replace(/[^+0-9]/g, '')}>{profile.phone}</a></p>}
        {profile.email && <p>{fa ? 'ایمیل' : 'Email'} <a className="underline" dir="ltr" href={'mailto:' + profile.email}>{profile.email}</a></p>}
      </address>
    </section>
  );
}

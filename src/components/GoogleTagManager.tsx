export function GoogleTagManager() {
  return (
    <>
      <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-596C8WTP" />
      <script dangerouslySetInnerHTML={{ __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag() { dataLayer.push(arguments); }
        gtag('js', new Date());
      ` }} />
    </>
  );
}

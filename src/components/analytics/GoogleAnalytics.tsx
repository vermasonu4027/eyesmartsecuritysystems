import Script from "next/script";
import { CONSENT_KEY } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/**
 * GA4 with Consent Mode v2. Nothing is stored until the visitor accepts the consent notice.
 * Renders nothing when NEXT_PUBLIC_GA_ID is not set.
 */
export function GoogleAnalytics() {
  if (!GA_ID) return null;

  const init = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
var c = null; try { c = localStorage.getItem(${JSON.stringify(CONSENT_KEY)}); } catch (e) {}
gtag('consent', 'default', {
  ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  analytics_storage: c === 'granted' ? 'granted' : 'denied'
});
gtag('js', new Date());
gtag('config', ${JSON.stringify(GA_ID)});
`;

  return (
    <>
      <Script id="ga-consent-init" strategy="afterInteractive">
        {init}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}

export const analyticsEnabled = Boolean(GA_ID);

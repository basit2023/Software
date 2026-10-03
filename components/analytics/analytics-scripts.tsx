import Script from "next/script";
import { analyticsConfig } from "@/config/analytics";

export function AnalyticsScripts() {
  const { gaMeasurementId, clarityProjectId } = analyticsConfig;

  return (
    <>
      {gaMeasurementId ? (
        <>
          <Script id="ga4-queue" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config','${gaMeasurementId}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            strategy="afterInteractive"
          />
        </>
      ) : null}

      {clarityProjectId ? (
        <>
          <Script id="clarity-queue" strategy="afterInteractive">
            {`window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};`}
          </Script>
          <Script
            src={`https://www.clarity.ms/tag/${clarityProjectId}`}
            strategy="lazyOnload"
          />
        </>
      ) : null}
    </>
  );
}

"use client";

import { useReportWebVitals } from "next/web-vitals";

export default function PerformanceMonitor() {
  useReportWebVitals((metric) => {
    if (typeof window.gtag === "function") {
      window.gtag("event", metric.name, {
        event_category: "Web Vitals",
        event_label: metric.id,
        value: Math.round(
          metric.name === "CLS" ? metric.value * 1000 : metric.value,
        ),
        non_interaction: true,
      });
    }

    window.dataLayer?.push({
      event: "web_vitals",
      metric_name: metric.name,
      metric_id: metric.id,
      metric_value: metric.value,
      metric_rating: metric.rating,
    });
  });

  return null;
}

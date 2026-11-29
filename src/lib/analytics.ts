export type AnalyticsProps = Record<string, string | number | boolean>

declare global {
  interface Window {
    umami?: {
      track: (event: string, data?: AnalyticsProps) => void
    }
  }
}

/** Custom events; pageviews come from the static script in index.html. */
export function track(event: string, data?: AnalyticsProps): void {
  window.umami?.track?.(event, data)
}

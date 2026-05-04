import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RefCheck — Automate Reference Check Scheduling',
  description: 'Automate reference check scheduling and follow-up for HR teams and recruiting agencies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2b0a729c-cd29-45a7-9c63-8b3cd2a42622"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}

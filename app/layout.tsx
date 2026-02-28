import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Henry Chat — Live Chat for Your Website',
  description: 'Add live chat to your site in 60 seconds. The affordable Intercom alternative.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}

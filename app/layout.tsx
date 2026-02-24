import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = { title: 'henry-chat — Live Chat for Websites', description: 'Embed live chat on any website. $9/mo vs Intercom $74/mo.' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body style={{backgroundColor:'#0d1117',color:'#e6edf3',minHeight:'100vh'}}>{children}</body></html>
}

import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Beltah Tech | Bot Hosting', description: 'Deploy and manage your WhatsApp bots from one secure dashboard.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }

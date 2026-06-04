import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

export const metadata: Metadata = {
  title: 'Pass Generator | Secure Password Generator',
  description: 'Generate strong and secure passwords with customizable options',
  generator: 'Next.js + Tailwind',
  icons: {
    icon: [
      {
        url: '/night-mode.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/night-mode.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/night-mode.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/night-mode.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

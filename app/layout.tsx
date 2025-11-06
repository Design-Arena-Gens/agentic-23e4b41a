import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Whiskers and Billy - A Tale of Friendship',
  description: 'A heartwarming 75-page storybook about a cat and baby goat',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

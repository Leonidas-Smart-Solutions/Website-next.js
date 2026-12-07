import '../src/index.css'
import 'aos/dist/aos.css'

export const metadata = {
  title: 'Leonidas Smart Solutions',
  description: 'Business Solutions & B2B Lead Generation',
  icons: { icon: '/LOGO.jpeg' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}

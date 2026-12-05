// import type { Metadata } from 'next'
// import { Geist, Geist_Mono } from 'next/font/google'
// import { Analytics } from '@vercel/analytics/next'
// import { CartProvider, WishlistProvider } from '@/lib/context'
// import { Header } from '@/components/header'
// import { Footer } from '@/components/footer'
// import { Toaster } from 'sonner'
// import { Suspense } from 'react'
// import './globals.css'
// import { ScrollToTop } from '@/components/scroll-to-top'
// import { PageTransition } from '@/components/page-transition'

// const _geist = Geist({ subsets: ["latin"] });
// const _geistMono = Geist_Mono({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: 'Organic Health - Natural Oils, Ghee & Wellness',
//   description: 'Premium organic, cold-pressed oils, pure ghee, honey, and Ayurvedic wellness products. Chemical-free, traditionally crafted health foods.',
//   generator: 'v0.app',
//   icons: {
//     icon: [
//       {
//         url: '/icon-light-32x32.png',
//         media: '(prefers-color-scheme: light)',
//       },
//       {
//         url: '/icon-dark-32x32.png',
//         media: '(prefers-color-scheme: dark)',
//       },
//       {
//         url: '/icon.svg',
//         type: 'image/svg+xml',
//       },
//     ],
//     apple: '/apple-icon.png',
//   },
// }


// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode
// }>) {
//   return (
//    <html
//   lang="en"
//   className="bg-background"
//   data-scroll-behavior="smooth"
// >
//       <body className="font-sans antialiased flex flex-col min-h-screen">
//         <CartProvider>
//           <WishlistProvider>

//             {/* Reset scroll position on navigation */}
//             <ScrollToTop />

//             <Suspense fallback={null}>
//               <Header />
//             </Suspense>

//            <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
//   <PageTransition>
//     {children}
//   </PageTransition>
// </main>

//             <Footer />

//           </WishlistProvider>
//         </CartProvider>

//         {process.env.NODE_ENV === 'production' && <Analytics />}

//         <Toaster richColors position="bottom-right" />
//       </body>
//     </html>
//   )
// }




import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider, WishlistProvider } from '@/lib/context'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Toaster } from 'sonner'
import { Suspense } from 'react'
// import { ScrollToTop } from '@/components/scroll-to-top'
import { PageTransition } from '@/components/page-transition'
import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Organic Health - Natural Oils, Ghee & Wellness',
  description:
    'Premium organic, cold-pressed oils, pure ghee, honey, and Ayurvedic wellness products. Chemical-free, traditionally crafted health foods.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background" data-scroll-behavior="smooth">
      <body className="font-sans antialiased flex flex-col min-h-screen">
        <CartProvider>
          <WishlistProvider>
            {/* <ScrollToTop /> */}

            <Suspense fallback={null}>
              <Header />
            </Suspense>

            <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
              <PageTransition>{children}</PageTransition>
            </main>

            <Footer />
          </WishlistProvider>
        </CartProvider>

        {process.env.NODE_ENV === 'production' && <Analytics />}
        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  )
}

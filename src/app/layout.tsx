import type {Metadata} from 'next';
import { Archivo, JetBrains_Mono } from 'next/font/google';
import dynamic from 'next/dynamic';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from '@/components/theme-provider'; // Import ThemeProvider
import { fetchAllSheetData } from '@/lib/sheets'
import { getSiteCopyValue } from '@/lib/site-copy'
import { resolveSiteUrl } from '@/lib/site-metadata'

// Live tuning panel for the 3D effects; only exists when running `npm run dev`
const DesignDials = process.env.NODE_ENV === 'development'
  ? dynamic(() => import('@/components/DesignDials'))
  : null

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono', preload: false })

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAllSheetData()
  const copy = data.siteCopy
  const title = getSiteCopyValue(copy, 'site_title')
  const description = getSiteCopyValue(copy, 'site_description')
  const siteUrl = resolveSiteUrl(data.settings.site_url ?? process.env.NEXT_PUBLIC_SITE_URL)

  return {
    ...(siteUrl ? {
      metadataBase: siteUrl,
      alternates: { canonical: '/' },
    } : {}),
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(title && description ? {
      openGraph: {
        type: 'website',
        title,
        description,
        ...(siteUrl ? { url: siteUrl.toString() } : {}),
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
      },
    } : {}),
    robots: { index: true, follow: true },
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          {DesignDials && <DesignDials />}
        </ThemeProvider>
      </body>
    </html>
  );
}

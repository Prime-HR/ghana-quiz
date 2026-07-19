import Script from 'next/script'
import './globals.css'

export const metadata = {
  title: 'Ghana: News & History Quiz',
  description: 'Test your knowledge on current events and history!',
  openGraph: {
    title: 'Ghana: News & History Quiz',
    description: 'Test your knowledge on current events and history!',
    siteName: 'Discover Ghana',
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Flag_of_Ghana.svg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div id="fb-root"></div>
        <Script id="facebook-jssdk" strategy="lazyOnload" crossOrigin="anonymous" src="https://connect.facebook.net/en_US/sdk.js" />
        <Script id="fb-init" strategy="lazyOnload">
          {`
            window.fbAsyncInit = function() {
              FB.init({
                appId      : '4520000508284285',
                cookie     : true,
                xfbml      : true,
                version    : 'v19.0'
              });
            };
          `}
        </Script>
        {children}
      </body>
    </html>
  )
}

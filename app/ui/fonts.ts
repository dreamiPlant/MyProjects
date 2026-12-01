import { Inter } from 'next/font/google';
import localFont from 'next/font/local'

export const inter = Inter({ subsets: ['latin'] });

export const estrella = localFont({
    src: '../fonts/Estrella/Estrella-Early.otf',
    variable: '--font-estrella'
})



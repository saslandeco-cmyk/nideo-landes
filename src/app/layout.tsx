import type {Metadata} from "next";import "./globals.css";
export const metadata:Metadata={title:"Nidéo Landes — Séjours dans les Landes",description:"Réservez une maison, une cabane ou un hébergement de charme dans les Landes.",metadataBase:new URL(process.env.NEXT_PUBLIC_APP_URL||"http://localhost:3000")};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="fr"><body>{children}</body></html>}

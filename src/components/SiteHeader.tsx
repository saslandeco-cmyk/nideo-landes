import Link from "next/link";
export function SiteHeader(){return <header className="container header"><Link className="logo" href="/">nidéo<span>.</span></Link><nav className="nav"><Link href="/recherche">Explorer</Link><Link href="/devenir-hote">Devenir hôte</Link><Link className="btn" href="/espace-voyageur">Mon espace</Link></nav></header>}

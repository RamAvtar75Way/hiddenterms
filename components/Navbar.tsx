import Link from 'next/link';
import { Button } from './ui/button';
import { ShieldCheck } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="border-b-2 border-primary/10 bg-background/80 backdrop-blur-xl sticky top-0 z-50 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-all duration-300 ring-1 ring-primary/20 group-hover:ring-primary/40">
                        <ShieldCheck className="w-6 h-6 text-primary" />
                    </div>
                    <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                        HiddenTerms
                    </span>
                </Link>
                <div className="flex items-center gap-6">
                    <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                        Dashboard
                    </Link>
                    <Button size="sm" className="rounded-full px-6 bg-gradient-to-r from-primary to-purple-600 hover:opacity-90 transition-opacity">
                        Analyze Now
                    </Button>
                </div>
            </div>
        </nav>
    );
}

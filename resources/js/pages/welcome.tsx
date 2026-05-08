import About from '@/components/About';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';

export default function Welcome({ skillsdev }: { skillsdev: string[] }) {
    return (
        <div className="flex h-screen flex-col gap-4 px-6 py-4">
            <Header />
            <main className="flex flex-col items-center justify-center gap-20">
                <Hero />
                <About />
                <Skills skills={skillsdev} />
            </main>
            <Footer />
        </div>
    );
}

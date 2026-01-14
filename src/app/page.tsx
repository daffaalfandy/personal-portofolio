export default function Home() {
    return (
        <div className="min-h-screen bg-background text-foreground p-8">
            <h1 className="text-4xl font-bold text-gradient mb-4">
                Design System Test
            </h1>

            <div className="glass p-6 rounded-lg mb-4">
                <p className="text-lg">Glassmorphism Card (Rich Mode)</p>
            </div>

            <div className="bg-background-secondary border border-border p-6 rounded-lg mb-4">
                <p className="text-foreground-secondary">Secondary Background</p>
            </div>

            <button className="mt-4 px-4 py-2 bg-accent text-background rounded-md hover:shadow-glow transition">
                Accent Button
            </button>
        </div>
    );
}


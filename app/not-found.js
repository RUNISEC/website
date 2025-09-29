import "./globals.css";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold mb-4">
                &lt;error: Cannot access memory at address 0x404&gt;
            </h1>
            <p className="text-accent mb-8">Return to safe memory.</p>
        </div>
    );
}

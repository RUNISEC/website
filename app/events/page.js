import "../globals.css";

export default function Events() {
    return (
        <div>
            {/*Event 1: first meeting*/}
            <section
                className="snap-start h-screen flex items-center justify-center"
                id="event1"
            >
                <div className="max-w-4xl mx-auto px-4 py-8">
                    <h2 className="text-2xl font-bold mb-2">First Meeting</h2>
                    <p className="text-gray-700">Date: xx.xx.xx</p>
                    <p className="text-gray-700">Time: xx:xx</p>
                    <p className="text-gray-700">Location: xxx</p>
                </div>
            </section>
        </div>
    );
}

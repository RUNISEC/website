import Link from "next/link";
import "./globals.css";

const asciiArt = `      :::::::::  :::    ::: ::::    ::: ::::::::::: ::::::::  :::::::::: :::::::: 
      :+:    :+: :+:    :+: :+:+:   :+:     :+:    :+:    :+: :+:       :+:    :+: 
     +:+    +:+ +:+    +:+ :+:+:+  +:+     +:+    +:+        +:+       +:+         
    +#++:++#:  +#+    +:+ +#+ +:+ +#+     +#+    +#++:++#++ +#++:++#  +#+          
   +#+    +#+ +#+    +#+ +#+  +#+#+#     +#+           +#+ +#+       +#+           
  #+#    #+# #+#    #+# #+#   #+#+#     #+#    #+#    #+# #+#       #+#    #+#     
 ###    ###  ########  ###    #### ########### ########  ########## ########       `;

export default function Home() {
    return (
        <div className="snap-y snap-mandatory h-screen overflow-y-auto">
            {/* Hero Section */}
            <section
                className="snap-start h-screen flex items-center justify-center"
                id="runisec"
            >
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <div className="flex flex-col items-center justify-center min-h-[50vh]">
                        <pre 
                            className="text-xl bg-gradient-to-r from-green-500 via-green-500 to-blue-500 text-transparent bg-clip-text font-mono leading-none"
                            style={{
                                fontSize: 'clamp(0.2rem, 4vw, 1rem)'
                            }}
                        >
                            {asciiArt}
                        </pre>
                    </div>
                </div>
            </section>

            {/* About RUNISEC Section */}
            <section
                className="snap-start h-screen flex items-center justify-center"
                id="about"
            >
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-4 text-foreground">
                        About RUNISEC
                    </h2>
                    <p className="text-accent/80 mb-4">
                        RUNISEC is Reichman University&apos;s cybersecurity club
                        and CTF team. We are a community of students, alumni,
                        and staff passionate about cybersecurity, ethical
                        hacking, and digital defense. Our mission is to provide
                        a platform for students to learn, practice, and excel in
                        cybersecurity through hands-on experience and
                        collaborative learning.
                    </p>
                </div>
            </section>

            {/* CTF Section */}
            <section
                className="snap-start h-screen flex items-center justify-center"
                id="ctf"
            >
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-4 text-foreground">
                        What is a CTF?
                    </h2>
                    <p className="text-accent/80 mb-4">
                        Capture The Flag (CTF) competitions are jeopardy style
                        challenges where participants solve various security
                        related tasks. These can include:
                    </p>
                    <ul className="list-none list-inside text-accent/80 mb-4">
                        <li>- Web Exploitation</li>
                        <li>- Binary Exploitation</li>
                        <li>- Reverse Engineering</li>
                        <li>- Cryptography</li>
                        <li>- Forensics</li>
                        <li>- And much more</li>
                    </ul>
                    <p className="text-accent/80">
                        CTFs are a great way to learn practical cybersecurity
                        skills in a fun and competitive environment. Whether
                        you&apos;re a beginner or an expert, there&apos;s always
                        something new to learn!
                    </p>
                </div>
            </section>

            {/* Join Section */}
            <section
                className="snap-start h-screen flex items-center justify-center"
                id="join"
            >
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-4 text-foreground">
                        Want to join?
                    </h2>
                    <p className="text-accent/80 mb-2">
                        <span className="font-semibold">Location:</span> XXXX
                        XXXX, Room XXX
                    </p>
                    <p className="text-accent/80 mb-2">
                        <span className="font-semibold">Time:</span> Every
                        XXXXXX, X:XX PM
                    </p>
                    <p className="text-accent/80 mb-4">
                        <span className="font-semibold">Discord:</span>{" "}
                        <Link
                            href="https://discord.gg/UhYE8JD3bA"
                            className="text-accent hover:underline"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Join our Discord!
                        </Link>
                    </p>
                    <p className="text-accent/80">
                        No prior experience required! We welcome students of all
                        skill levels who are interested in cybersecurity. Come
                        join us to learn, practice, and compete in CTFs
                        together!
                    </p>
                </div>
            </section>

            {/* Team Section */}
            <section
                className="snap-start h-screen flex items-center justify-center"
                id="team"
            >
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-4 text-foreground">
                        The Team
                    </h2>
                    <p className="text-accent/80 mb-4">
                        At heart, we are a community of passionate, self-taught
                        security enthusiasts dedicated to sharing our knowledge
                        with anyone eager to learn. We strongly believe in the
                        freedom of information and commit our own time to
                        creating resources, organizing meetups, and hosting
                        educational events. Our current officers are:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="bg-background p-4 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold mb-2">
                                President
                            </h3>
                            <p className="text-accent/80">Max Dekel</p>
                        </div>
                        <div className="bg-background p-4 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold mb-2">
                                Vice President
                            </h3>
                            <p className="text-accent/80">Nir Lichtman</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

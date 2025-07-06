import Link from "next/link"
import { ArrowLeft, Terminal, Globe, Shield, Zap } from "lucide-react"

export default function DocsPage() {
    return (
        <div className="min-h-screen p-4 sm:p-8 font-[family-name:var(--font-geist-sans)]">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <header className="flex items-center gap-4 mb-12">
                    <Link href="/" className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
                        <ArrowLeft className="h-4 w-4" />
                        Home
                    </Link>
                    <div className="h-4 w-px bg-gray-300" />
                    <h1 className="text-2xl font-bold">Documentation</h1>
                </header>

                {/* Content */}
                <div className="space-y-12">
                    {/* Quick Start */}
                    <section>
                        <h2 className="text-xl font-semibold mb-6">Quick Start</h2>
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium mb-3">1. Install the CLI</h3>
                                <div className="rounded-lg bg-black text-white font-mono p-4 text-sm">
                                    <code>npm install -g bro</code>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-medium mb-3">2. Authenticate</h3>
                                <div className="rounded-lg bg-black text-white font-mono p-4 text-sm mb-3">
                                    <code>bro auth</code>
                                </div>
                                <p className="text-gray-600 text-sm">This will open your browser to sign in with GitHub or Google.</p>
                            </div>

                            <div>
                                <h3 className="text-lg font-medium mb-3">3. Start a tunnel</h3>
                                <div className="rounded-lg bg-black text-white font-mono p-4 text-sm mb-3">
                                    <code>bro tunnel 3000</code>
                                </div>
                                <p className="text-gray-600 text-sm">
                                    This will expose your local server running on port 3000 to the internet.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Features */}
                    <section>
                        <h2 className="text-xl font-semibold mb-6">Features</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex gap-4 p-4 rounded-lg border border-black/[.08] bg-white">
                                <Terminal className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="font-medium mb-2">Simple CLI</h3>
                                    <p className="text-sm text-gray-600">Easy-to-use command line interface with intuitive commands.</p>
                                </div>
                            </div>

                            <div className="flex gap-4 p-4 rounded-lg border border-black/[.08] bg-white">
                                <Globe className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="font-medium mb-2">Global Access</h3>
                                    <p className="text-sm text-gray-600">Expose your localhost to the internet with a public URL.</p>
                                </div>
                            </div>

                            <div className="flex gap-4 p-4 rounded-lg border border-black/[.08] bg-white">
                                <Shield className="h-6 w-6 text-purple-600 mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="font-medium mb-2">Secure</h3>
                                    <p className="text-sm text-gray-600">All connections are secured with HTTPS encryption.</p>
                                </div>
                            </div>

                            <div className="flex gap-4 p-4 rounded-lg border border-black/[.08] bg-white">
                                <Zap className="h-6 w-6 text-yellow-600 mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="font-medium mb-2">Fast Setup</h3>
                                    <p className="text-sm text-gray-600">Get up and running in seconds with minimal configuration.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Commands */}
                    <section>
                        <h2 className="text-xl font-semibold mb-6">Commands</h2>
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium mb-3">Authentication</h3>
                                <div className="space-y-3">
                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <code className="font-mono text-sm">bro auth</code>
                                        <p className="text-sm text-gray-600 mt-2">Authenticate with your BroItsLive account</p>
                                    </div>
                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <code className="font-mono text-sm">bro logout</code>
                                        <p className="text-sm text-gray-600 mt-2">Sign out from your account</p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-medium mb-3">Tunneling</h3>
                                <div className="space-y-3">
                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <code className="font-mono text-sm">bro tunnel &lt;port&gt;</code>
                                        <p className="text-sm text-gray-600 mt-2">Create a tunnel to expose your local server</p>
                                    </div>
                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <code className="font-mono text-sm">bro tunnel &lt;port&gt; --name &lt;tunnel-name&gt;</code>
                                        <p className="text-sm text-gray-600 mt-2">Create a named tunnel with a custom subdomain</p>
                                    </div>
                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <code className="font-mono text-sm">bro list</code>
                                        <p className="text-sm text-gray-600 mt-2">List all your active tunnels</p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-medium mb-3">Utility</h3>
                                <div className="space-y-3">
                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <code className="font-mono text-sm">bro status</code>
                                        <p className="text-sm text-gray-600 mt-2">Check your authentication status</p>
                                    </div>
                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <code className="font-mono text-sm">bro help</code>
                                        <p className="text-sm text-gray-600 mt-2">Show help information</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Examples */}
                    <section>
                        <h2 className="text-xl font-semibold mb-6">Examples</h2>
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium mb-3">Basic Usage</h3>
                                <div className="rounded-lg bg-black text-white font-mono p-4 text-sm space-y-2">
                                    <div>
                                        <span className="text-gray-400"># Start your local server</span>
                                    </div>
                                    <div>npm run dev</div>
                                    <div></div>
                                    <div>
                                        <span className="text-gray-400"># In another terminal, create a tunnel</span>
                                    </div>
                                    <div>bro tunnel 3000</div>
                                    <div></div>
                                    <div>
                                        <span className="text-gray-400"># Your app is now live at https://random-name.broitslive.com</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-medium mb-3">Custom Subdomain</h3>
                                <div className="rounded-lg bg-black text-white font-mono p-4 text-sm space-y-2">
                                    <div>
                                        <span className="text-gray-400"># Create a tunnel with a custom name</span>
                                    </div>
                                    <div>bro tunnel 3000 --name my-awesome-app</div>
                                    <div></div>
                                    <div>
                                        <span className="text-gray-400">
                                            # Your app is now live at https://my-awesome-app.broitslive.com
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* FAQ */}
                    <section>
                        <h2 className="text-xl font-semibold mb-6">FAQ</h2>
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium mb-2">How do I get started?</h3>
                                <p className="text-gray-600">
                                    Install the CLI with{" "}
                                    <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">npm install -g bro</code>, then run{" "}
                                    <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">bro auth</code> to authenticate.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-lg font-medium mb-2">Is it free?</h3>
                                <p className="text-gray-600">Yes! BroItsLive is free to use for personal and educational projects.</p>
                            </div>

                            <div>
                                <h3 className="text-lg font-medium mb-2">Can I use custom domains?</h3>
                                <p className="text-gray-600">
                                    Currently, we provide subdomains on broitslive.com. Custom domain support is coming soon.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-lg font-medium mb-2">How secure is it?</h3>
                                <p className="text-gray-600">
                                    All tunnels use HTTPS encryption, and we don&apos;t store or log your application data.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Support */}
                    <section className="border-t border-gray-200 pt-12">
                        <h2 className="text-xl font-semibold mb-6">Need Help?</h2>
                        <div className="rounded-lg bg-gray-50 p-6">
                            <p className="text-gray-600 mb-4">If you need assistance or have questions, feel free to reach out:</p>
                            <div className="space-y-2 text-sm">
                                <p>
                                    <span className="font-medium">Email:</span>{" "}
                                    <a href="mailto:pvks5423@gmail.com" className="text-blue-600 hover:underline">
                                        pvks5423@gmail.com
                                    </a>
                                </p>
                                <p>
                                    <span className="font-medium">GitHub:</span>{" "}
                                    <a
                                        href="https://github.com/prattiikk/Tunnel-NextJS-Server"
                                        className="text-blue-600 hover:underline"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        prattiikk/Tunnel-NextJS-Server
                                    </a>
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}

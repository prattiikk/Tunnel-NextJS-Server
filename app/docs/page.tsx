
import Link from "next/link"
// import { ArrowLeft, Terminal, Globe, Shield, Zap } from "lucide-react"
import { ArrowLeft } from "lucide-react";



export default function DocsPage() {
  return (
    <div className="grid min-h-screen grid-rows-[20px_1fr_20px] items-center justify-items-center gap-16 p-8 pb-20 font-[family-name:var(--font-geist-sans)] sm:p-20">
      <main className="row-start-2 flex flex-col items-center gap-8 sm:items-start max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
          <div className="h-4 w-px bg-gray-300" />
          <h1 className="text-3xl font-bold">Documentation</h1>
        </div>



        {/* Features */}
        {/* <section className="w-full space-y-6">
          <h2 className="text-xl font-semibold">Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex gap-3 p-4 rounded-lg border border-black/[.08] bg-white">
              <Terminal className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-medium mb-1">Simple CLI</h3>
                <p className="text-sm text-gray-600">Easy commands</p>
              </div>
            </div>

            <div className="flex gap-3 p-4 rounded-lg border border-black/[.08] bg-white">
              <Globe className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-medium mb-1">Global Access</h3>
                <p className="text-sm text-gray-600">Public URLs</p>
              </div>
            </div>

            <div className="flex gap-3 p-4 rounded-lg border border-black/[.08] bg-white">
              <Shield className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-medium mb-1">Secure</h3>
                <p className="text-sm text-gray-600">HTTPS encryption</p>
              </div>
            </div>

            <div className="flex gap-3 p-4 rounded-lg border border-black/[.08] bg-white">
              <Zap className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-medium mb-1">Fast Setup</h3>
                <p className="text-sm text-gray-600">Ready in seconds</p>
              </div>
            </div>
          </div>
        </section> */}

        {/* Commands */}
        <section className="w-full space-y-6">
          <h2 className="text-xl font-semibold">Commands</h2>
          <div className="space-y-4">
            <div className="rounded-lg bg-gray-50 p-4">
              <code className="font-mono text-sm font-medium">bro auth</code>
              <p className="text-sm text-gray-600 mt-1">Authenticate with your account</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4">
              <code className="font-mono text-sm font-medium">bro expose --port &lt;port&gt; --name &lt;name&gt; </code>
              <p className="text-sm text-gray-600 mt-1">Create a tunnel to your local server</p>
              <p className="text-sm text-gray-600 mt-1"> --name : Unique identifier for your tunnels for better management</p>
              <p className="text-sm text-gray-600 mt-1"> --description (Optional) : description</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4">
              <code className="font-mono text-sm font-medium">bro staus</code>
              <p className="text-sm text-gray-600 mt-1">check your authentication status</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4">
              <code className="font-mono text-sm font-medium">bro logout</code>
              <p className="text-sm text-gray-600 mt-1">logout</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4">
              <code className="font-mono text-sm font-medium">bro help</code>
              <p className="text-sm text-gray-600 mt-1">Show help information</p>
            </div>
          </div>
        </section>

        {/* Example */}
        <section className="w-full space-y-6">
          <h2 className="text-xl font-semibold">Example</h2>
          <div className="rounded-lg bg-black text-white font-mono p-4 text-sm space-y-2">
            <div>
              <span className="text-gray-400"># Start your local server</span>
            </div>
            <div>npm run dev</div>
            <div></div>
            <div>
              <span className="text-gray-400"># Create a tunnel</span>
            </div>
            <div>bro expose --port 3000 --name &apos;server&apos;</div>
            <div></div>
            <div>
              <span className="text-gray-400"># Your app is now live!</span>
            </div>
          </div>
        </section>
        <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row">
          {/* <button onClick={goHome} className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
            <HomeIcon width={16} height={16} aria-hidden />
            Home
          </button> */}
          {/* <Link href="/docs" className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
            <Image src="/file.svg" alt="" width={16} height={16} aria-hidden />
            Quick Start
          </Link> */}
        </div>

        {/* Support */}
        {/* <section className="w-full space-y-4 border-t border-gray-200 pt-8">
          <h2 className="text-xl font-semibold">Need Help?</h2>
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-gray-600 mb-3">Get in touch if you need assistance:</p>
            <div className="space-y-1 text-sm">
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
        </section> */}
      </main>
    </div>
  )
}

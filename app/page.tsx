"use client"

import type React from "react"

import { signOut, useSession } from "next-auth/react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Copy, CopyCheck, HomeIcon } from "lucide-react"

export default function Home() {
  const { status } = useSession()
  const [step, setStep] = useState(0)

  const goToInstallPage = () => {
    setStep(1)
  }
  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" })
  }

  if (status === "loading") {
    return (
      <div className="flex h-screen items-center justify-center">
        <h1 className="text-xl">BroItsLive.com</h1>
      </div>
    )
  }

  if (step === 1) {
    return <Install goHomeSetter={setStep} />
  }

  const isAuthenticated = status === "authenticated"

  return (
    <div className="grid min-h-screen grid-rows-[20px_1fr_20px] items-center justify-items-center gap-16 p-8 pb-20 font-[family-name:var(--font-geist-sans)] sm:p-20">
      <main className="row-start-2 flex flex-col items-center gap-8 sm:items-start">
        <h1 className="mb-4 text-3xl font-bold">BroItsLive</h1>
        <p className="mb-8 text-center text-lg text-gray-600 sm:text-left">
          expose your local system over the web using few clicks
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <button
            className="flex h-10 items-center justify-center rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] sm:h-12 sm:px-5 sm:text-base"
            onClick={goToInstallPage}
          >
            Quick Start
          </button>

          {isAuthenticated ? (
            <button
              className="flex h-10 items-center justify-center rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] sm:h-12 sm:px-5 sm:text-base"
              onClick={handleSignOut}
            >
              logout
            </button>
          ) : (
            <Link
              href="/user/signin"
              className="flex h-10 items-center justify-center rounded-lg border border-black/[.08] px-4 text-sm font-medium transition-colors hover:border-transparent hover:bg-[#f2f2f2] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] sm:h-12 sm:px-5 sm:text-base"
            >
              Sign&nbsp;In
            </Link>
          )}
        </div>

        <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row">
          <Link href="/docs" className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
            <Image src="/file.svg" alt="" width={16} height={16} aria-hidden />
            Docs
          </Link>
          {isAuthenticated && (
            <Link
              href="/user/dashboard"
              className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4"
            >
              <Image src="/window.svg" alt="" width={16} height={16} aria-hidden />
              Dashboard
            </Link>
          )}
        </div>
      </main>
    </div>
  )
}

type InstallProps = {
  goHomeSetter: React.Dispatch<React.SetStateAction<number>>
}

const Install = ({ goHomeSetter }: InstallProps) => {
  const { status } = useSession()
  const [copyStates, setCopyStates] = useState<{ [key: string]: boolean }>({})

  const goHome = () => {
    goHomeSetter(0)
  }

  const copyToClipboard = async (command: string, key: string) => {
    try {
      await navigator.clipboard.writeText(command)
      setCopyStates(prev => ({ ...prev, [key]: true }))
      setTimeout(() => {
        setCopyStates(prev => ({ ...prev, [key]: false }))
      }, 2000)
    } catch {
      // Failed to copy
    }
  }

  const isAuthenticated = status === "authenticated"
  const toolName = process.env.NPM_NAME || "@prattiikk/bro"

  return (
    <div className="grid min-h-screen grid-rows-[20px_1fr_20px] items-center justify-items-center gap-16 p-8 pb-20 font-[family-name:var(--font-geist-sans)] sm:p-20">
      <main className="row-start-2 mt-8 flex flex-col items-center gap-8 sm:items-start">
        {/* Quick Start */}
        <section className="w-full space-y-6">
          <h1 className="mb-4 text-3xl font-bold">Quick Start</h1>
          <div className="space-y-6">
            {/* 1. Install */}
            <div>
              <h3 className="font-semibold text-lg mb-2">1. Install the CLI</h3>
              <div className="w-full max-w-[500px] rounded-lg bg-black text-white font-mono p-4 text-sm flex justify-between items-center">
                <code>npm install -g {toolName}</code>
                <button
                  onClick={() => copyToClipboard(`npm install -g ${toolName}`, 'install')}
                  className="transition-all duration-300 ease-in-out"
                >
                  <div className="flex items-center justify-center w-5 h-5">
                    {copyStates.install ? (
                      <CopyCheck key="check" className="transition-all duration-300" />
                    ) : (
                      <Copy key="copy" className="transition-all duration-300" />
                    )}
                  </div>
                </button>
              </div>
            </div>

            {/* 2. Authenticate */}
            <div>
              <h3 className="font-semibold text-lg mb-2">2. Authenticate</h3>
              <div className="w-full max-w-[500px] rounded-lg bg-black text-white font-mono p-4 text-sm flex justify-between items-center">
                <code>bro auth</code>
                <button
                  onClick={() => copyToClipboard('bro auth', 'auth')}
                  className="transition-all duration-300 ease-in-out"
                >
                  <div className="flex items-center justify-center w-5 h-5">
                    {copyStates.auth ? (
                      <CopyCheck key="check" className="transition-all duration-300" />
                    ) : (
                      <Copy key="copy" className="transition-all duration-300" />
                    )}
                  </div>
                </button>
              </div>
              <p className="text-gray-600 text-sm">Opens your browser to sign in.</p>
            </div>

            {/* 3. Start Tunnel */}
            <div>
              <h3 className="font-semibold text-lg mb-2">3. Start a Tunnel</h3>
              <div className="w-full max-w-[500px] rounded-lg bg-black text-white font-mono p-4 text-sm flex justify-between items-center">
                <code>bro expose --port 3000 --name xyz --description &apos;backend-server&apos;</code>
                <button
                  onClick={() => copyToClipboard("bro expose --port 3000 --name xyz --description 'backend-server'", 'expose')}
                  className="transition-all duration-300 ease-in-out"
                >
                  <div className="flex items-center justify-center w-5 h-5">
                    {copyStates.expose ? (
                      <CopyCheck key="check" className="transition-all duration-300" />
                    ) : (
                      <Copy key="copy" className="transition-all duration-300" />
                    )}
                  </div>
                </button>
              </div>
              <p className="text-gray-600 text-sm mb-1">
                Exposes your local server to the internet.
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-500">
            Make sure you have Node.js installed. This will install the BroItsLive CLI.
          </p>
        </section>

        <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row">
          <button
            onClick={goHome}
            className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4"
          >
            <HomeIcon width={16} height={16} aria-hidden />
            Home
          </button>
          <Link href="/docs" className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
            <Image src="/file.svg" alt="" width={16} height={16} aria-hidden />
            Docs
          </Link>
          {isAuthenticated && (
            <Link
              href="/user/dashboard"
              className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4"
            >
              <Image src="/window.svg" alt="" width={16} height={16} aria-hidden />
              Dashboard
            </Link>
          )}
        </div>
      </main>
    </div>
  )
}
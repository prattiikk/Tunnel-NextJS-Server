"use client"

import type React from "react"

import { signOut, useSession } from "next-auth/react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowLeft, Copy, CopyCheck, HomeIcon } from "lucide-react"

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

        <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row">
          <button
            className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4"
            onClick={goToInstallPage}
          >
            <Image src="/window.svg" alt="" width={16} height={16} aria-hidden />
            Quick Start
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
          {isAuthenticated ? (
            <button
              className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4"
              onClick={handleSignOut}
            >
              <Image src="/globe.svg" alt="" width={16} height={16} aria-hidden />
              logout
            </button>
          ) : (
            <Link
              href="/user/signin"
              className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4"
            >
              <Image src="/globe.svg" alt="" width={16} height={16} aria-hidden />
              Sign In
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
      setCopyStates((prev) => ({ ...prev, [key]: true }))
      setTimeout(() => {
        setCopyStates((prev) => ({ ...prev, [key]: false }))
      }, 2000)
    } catch {
      // Failed to copy
    }
  }

  const isAuthenticated = status === "authenticated"
  const toolName = process.env.NPM_NAME || "@prattiikk/bro"

  return (
    <div className="grid min-h-screen grid-rows-[20px_1fr_20px] items-center justify-items-center gap-16 p-8 pb-20 font-[family-name:var(--font-geist-sans)] sm:p-20">
      <main className="row-start-2 flex flex-col items-center gap-8 sm:items-start max-w-2xl">

        <div className="flex items-center gap-4">
          <button onClick={goHome} className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
            <ArrowLeft className="h-4 w-4" />
            Home
          </button>
          <div className="h-4 w-px bg-gray-300" />
          <h1 className="text-3xl font-bold">Quick Start</h1>
        </div>

        <div className="space-y-6 w-full">
          {/* Install */}
          <div>
            <h3 className="font-medium mb-2">Install</h3>
            <div className="w-full rounded-lg bg-black text-white font-mono p-4 text-sm flex justify-between items-center">
              <code>npm install -g {toolName}</code>
              <button
                onClick={() => copyToClipboard(`npm install -g ${toolName}`, "install")}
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

          {/* Authenticate */}
          <div>
            <h3 className="font-medium mb-2">Authenticate</h3>
            <div className="w-full rounded-lg bg-black text-white font-mono p-4 text-sm flex justify-between items-center">
              <code>bro auth</code>
              <button
                onClick={() => copyToClipboard("bro auth", "auth")}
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
          </div>

          {/* Expose */}
          <div>
            <h3 className="font-medium mb-2">Expose</h3>
            <div className="w-full rounded-lg bg-black text-white font-mono p-4 text-sm flex justify-between items-center">
              <code>bro expose --port 3000 --name server</code>
              <button
                onClick={() => copyToClipboard("bro expose --port 3000 --name server", "expose")}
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
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row">
          {/* <button onClick={goHome} className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
            <HomeIcon width={16} height={16} aria-hidden />
            Home
          </button> */}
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

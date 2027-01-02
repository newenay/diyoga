"use client";

import Image from "next/image";

const indexBase = process.env.PAGES_BASE_PATH;

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black">
        <a
          href="/"
          className="flex items-center space-x-4 hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg p-2"
          aria-label="Go to home page"
        >
          <Image
            className="dark:invert"
            src="/images/diyoga_temp_logo.png"
            alt="Diyoga Logo"
            width={400}
            height={400}
            priority
            unoptimized
          />
        </a>

        <div className="mt-8">
          <a
            href="/modal"
            className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            About & Contact
          </a>
        </div>

        <div className="mt-8">
          <a
            href="/products"
            className="inline-block px-8 py-4 bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-700 dark:hover:bg-zinc-600 text-zinc-900 dark:text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            View Our Projects
          </a>
        </div>

        <div className="mt-8">
          <p>
            <span className="yellow-text">
              <small>NODE_ENV: {process.env.NODE_ENV}</small>
            </span>
          </p>
          {/* <p>
            <span className="yellow-text">
              <small>PAGES_BASE_PATH: {process.env.PAGES_BASE_PATH}</small>
            </span>
          </p>
          <p>
            <span className="yellow-text">
              <small>indexBase: {indexBase}</small>
            </span>
          </p>
          <p>
            <span className="yellow-text">
              <small>INPUT_PATH: {process.env.INPUT_PATH}</small>
            </span>
          </p> */}
        </div>
      </main>
    </div>
  );
}

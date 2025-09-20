import React from "react";

// TechSpot-like article page (single-file React component)
// Tailwind CSS utility classes are used for styling (no external CSS file required here).
// To preview this, ensure your project is configured with Tailwind CSS.

export default function Project() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 antialiased">
      {/* Topbar / Header */}
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">TS</div>
                <div className="hidden sm:block">
                  <div className="text-lg font-semibold">TechSpot</div>
                  <div className="text-xs text-gray-500">Serving tech enthusiasts for over 25 years.</div>
                </div>
              </div>

              <nav className="hidden md:flex items-center gap-4 text-sm">
                <a className="px-3 py-2 rounded-md hover:bg-gray-50">News</a>
                <a className="px-3 py-2 rounded-md hover:bg-gray-50">Reviews</a>
                <a className="px-3 py-2 rounded-md hover:bg-gray-50">How-To</a>
                <a className="px-3 py-2 rounded-md bg-red-600 text-white rounded-sm">Trending</a>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center border rounded-md px-3 py-1 text-sm text-gray-600 bg-gray-50">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" />
                </svg>
                <input className="bg-transparent outline-none w-32" placeholder="Search" />
              </div>

              <button className="text-sm px-4 py-2 rounded-md border hover:bg-gray-50">Subscribe</button>
              <button className="text-sm px-4 py-2 rounded-md bg-blue-600 text-white hover:opacity-95">Log in</button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero / Article area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Article column */}
          <article className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-8">
                <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">Intel CEO calls China ties allegations "misinformation" after Trump demands resignation</h1>

                <div className="mt-4 text-sm text-gray-600 flex items-center gap-3">
                  <span>By Daniel Sims</span>
                  <span>•</span>
                  <span>August 8, 2025 at 5:21 PM</span>
                  <span className="ml-4 text-gray-400">| 32 comments</span>
                </div>

                <div className="mt-6">
                  <img
                    src="https://www.techspot.com/images2/news/bigimage/2025/08/2025-08-08-image-24-j_1100.webp"
                    alt="Intel CEO news"
                    className="w-full rounded-lg object-cover max-h-[520px]"
                  />
                </div>

                <div className="mt-6 text-gray-700 leading-relaxed text-base">
                  <p className="mb-4 font-semibold">Lip-Bu Tan reaffirms commitment to US' chipmaking competitiveness</p>

                  <p>
                    A hot potato: Intel CEO Lip-Bu Tan has described recent suspicion about his past dealings with China as
                    "misinformation," as the company works to resolve the matter with the Trump administration. The US government is targeting
                    the chipmaker's boss during a prolonged crisis for the company, which is struggling to salvage its manufacturing business.
                  </p>

                  <p className="mt-4">
                    In a letter to Intel staff, Tan confirmed that the company is meeting with the Trump administration to address allegations
                    about his ties to China. He also reaffirmed his commitment to strengthening the US position in the semiconductor industry.
                  </p>

                  <p className="mt-4">
                    The controversy began when, citing national security concerns, US Republican Senator Tom Cotton questioned Intel's board of
                    directors about Tan's large investments in Chinese chip companies and Cadence's violation of US export laws concerning China
                    during his time as Cadence CEO.
                  </p>
                </div>

                <div className="mt-6">
                  <img
                    src="https://www.techspot.com/images2/news/bigimage/2025/06/2025-06-21-image-7-j_1100.webp"
                    alt="Intel CEO secondary"
                    className="w-full rounded-lg object-cover max-h-[420px]"
                  />
                </div>

                <div className="mt-6 text-gray-700 leading-relaxed">
                  <p>
                    Through his venture capital firm, Walden, Tan has also invested more than $200 million in advanced Chinese chipmakers. According
                    to Reuters, none of these companies is on the US list of banned entities linked to China's military-industrial complex. Nonetheless,
                    President Trump has called for Tan's immediate resignation.
                  </p>

                  <p className="mt-4">
                    In his letter, Tan stated that over a career spanning four decades, he has adhered to the highest legal and ethical standards while
                    building relationships worldwide. He also emphasized Intel's critical position as the only American company manufacturing advanced
                    chips, as the company competes with rivals from Taiwan and South Korea.
                  </p>

                  <div className="mt-6 p-4 bg-gray-50 rounded-md">
                    <strong>Related Stories</strong>
                    <ul className="mt-2 list-disc list-inside text-sm text-gray-700">
                      <li>President Trump says Intel CEO Lip-Bu Tan must resign over reported China ties</li>
                      <li>Apple unveils new $100 billion US investment plan amid tariff pressure</li>
                    </ul>
                  </div>

                  <p className="mt-6 text-sm text-gray-500">Tan noted that he has lived in the United States for more than 40 years and is committed to the nation's security and economic strength.</p>

                  <p className="mt-4 text-sm text-gray-500">He was born in Malaysia and educated in Singapore and the US.</p>

                  <div className="mt-6">
                    <a
                      href="https://www.techspot.com/news/109004-intel-ceo-calls-china-ties-allegations-misinformation-after.html"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block text-blue-600 font-medium"
                    >
                      Read the full article on TechSpot
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom actions */}
            <div className="mt-6 flex items-center gap-3">
              <button className="px-4 py-2 rounded-md border">Share</button>
              <button className="px-4 py-2 rounded-md bg-gray-800 text-white">Save</button>
            </div>
          </article>

          {/* Right column / sidebar */}
          <aside className="space-y-6">
            <div className="bg-white p-4 rounded-2xl shadow-sm">
              <h4 className="font-semibold">Trending</h4>
              <ol className="mt-3 space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-xs text-gray-400">1</span>
                  <div>
                    <div className="font-medium">President Trump says Intel CEO must resign</div>
                    <div className="text-xs text-gray-500">Aug 8, 2025</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xs text-gray-400">2</span>
                  <div>
                    <div className="font-medium">Apple announces $100B US investment</div>
                    <div className="text-xs text-gray-500">Jun 30, 2025</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xs text-gray-400">3</span>
                  <div>
                    <div className="font-medium">Cadence pleads guilty over exports</div>
                    <div className="text-xs text-gray-500">Jun 2025</div>
                  </div>
                </li>
              </ol>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm">
              <h4 className="font-semibold">Sign up to our newsletter</h4>
              <p className="text-sm text-gray-600 mt-2">Get the latest stories delivered to your inbox.</p>
              <div className="mt-3 flex gap-2">
                <input className="flex-1 rounded-md border px-3 py-2 text-sm outline-none" placeholder="Your email" />
                <button className="px-3 py-2 rounded-md bg-blue-600 text-white text-sm">Sign up</button>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm text-sm text-gray-600">
              <strong>Sponsored</strong>
              <p className="mt-2">Learn how to optimize your dev stack for production.</p>
            </div>
          </aside>
        </div>
      </main>

      <footer className="border-t bg-white mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-sm text-gray-600">© 2025 TechSpot-style demo. Not affiliated with TechSpot.</div>
      </footer>
    </div>
  );
}

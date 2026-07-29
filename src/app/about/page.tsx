'use client'

import Link from 'next/link'
import { ArrowLeft, User, Code, Shield, Globe } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Navigation */}
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <span className="text-zinc-300 dark:text-zinc-700">|</span>
          <Link href="/" className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
            AI Image Tools
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
            <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">About AI Image Tools</h1>
            <p className="text-sm text-zinc-400">Free, privacy-first image processing in your browser</p>
          </div>
        </div>

        <div className="space-y-8 text-zinc-600 dark:text-zinc-400">
          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">Who We Are</h2>
            <p className="leading-relaxed">
              AI Image Tools is an independent project built and maintained by a solo developer based in Shanghai, China. 
              I created this platform because I was frustrated with existing online image tools that required uploading 
              sensitive files to unknown servers, charged subscription fees for basic features, or produced poor quality results.
            </p>
            <p className="leading-relaxed mt-3">
              As a developer who frequently works with images for web projects, e-commerce, and personal use, 
              I needed tools that were fast, private, and completely free. When I couldn't find what I was looking for, 
              I decided to build it myself.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">What We Do</h2>
            <p className="leading-relaxed">
              AI Image Tools provides nine professional-grade image processing tools that run entirely in your web browser. 
              Unlike traditional online tools that upload your files to a server for processing, our tools use WebAssembly, 
              TensorFlow.js, and Canvas API to process everything locally on your device.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <h3 className="font-medium text-zinc-800 dark:text-zinc-200 mb-2">AI-Powered Tools</h3>
                <ul className="text-sm space-y-1">
                  <li>• Background Removal (u2net)</li>
                  <li>• AI Image Upscaling (Real-ESRGAN)</li>
                  <li>• OCR Text Extraction (Tesseract)</li>
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <h3 className="font-medium text-zinc-800 dark:text-zinc-200 mb-2">Fast Processing Tools</h3>
                <ul className="text-sm space-y-1">
                  <li>• Image Compression</li>
                  <li>• Format Conversion</li>
                  <li>• Resize & Crop</li>
                  <li>• ID Photo Maker</li>
                  <li>• Quick Resizer</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">Our Values</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-zinc-800 dark:text-zinc-200">Privacy First</h3>
                  <p className="text-sm leading-relaxed">
                    Your images never leave your device. We don't upload, store, or transmit your files. 
                    This is especially important for sensitive documents, personal photos, and confidential work materials.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Code className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-zinc-800 dark:text-zinc-200">Open Source</h3>
                  <p className="text-sm leading-relaxed">
                    The entire project is open source under the AGPL v3 license. You can review the code, 
                    verify our privacy claims, contribute improvements, or fork it for your own use. 
                    Transparency builds trust.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-zinc-800 dark:text-zinc-200">Free Forever</h3>
                  <p className="text-sm leading-relaxed">
                    No subscriptions, no watermarks, no usage limits. Since processing happens in your browser, 
                    we have zero server costs for image processing. This allows us to keep the tools free for everyone.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">How It Works</h2>
            <p className="leading-relaxed">
              When you use one of our tools, the image processing happens directly in your browser using modern web technologies:
            </p>
            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li><strong>WebAssembly</strong> — Runs high-performance image processing algorithms at near-native speed</li>
              <li><strong>TensorFlow.js</strong> — Powers our AI features (background removal, upscaling) with neural networks</li>
              <li><strong>Canvas API</strong> — Handles image manipulation, cropping, and format conversion</li>
              <li><strong>Tesseract.js</strong> — Provides OCR capabilities for text extraction in 20+ languages</li>
            </ul>
            <p className="leading-relaxed mt-3">
              The first time you use an AI feature, the model downloads to your browser (2-10MB). 
              After that, everything works offline — no internet connection required for processing.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">Why Browser-Based Processing?</h2>
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800">
                <h3 className="font-medium text-green-800 dark:text-green-200 mb-1">Privacy</h3>
                <p className="text-sm text-green-700 dark:text-green-300">
                  Your files never touch our servers. No risk of data breaches, no third-party access, no tracking.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                <h3 className="font-medium text-blue-800 dark:text-blue-200 mb-1">Speed</h3>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  No upload/download wait times. Processing starts instantly and completes in seconds.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800">
                <h3 className="font-medium text-purple-800 dark:text-purple-200 mb-1">No Limits</h3>
                <p className="text-sm text-purple-700 dark:text-purple-300">
                  Process as many images as you want, as large as your device can handle. No daily caps or file size restrictions.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">Our Commitment</h2>
            <p className="leading-relaxed">
              We are committed to maintaining these tools as a free resource for the community. 
              We regularly update the AI models, add new features based on user feedback, and improve performance. 
              If you find these tools useful, you can support the project by:
            </p>
            <ul className="list-disc pl-6 mt-3 space-y-1">
              <li>Sharing it with others who might benefit</li>
              <li>Reporting bugs or suggesting features on GitHub</li>
              <li>Contributing code improvements (AGPL v3 licensed)</li>
              <li>Providing feedback through our contact form</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">Contact</h2>
            <p className="leading-relaxed">
              Have questions, suggestions, or found a bug? We'd love to hear from you.
            </p>
            <ul className="list-disc pl-6 mt-3 space-y-1">
              <li>Email: <a href="mailto:support.img@aixiaot.com" className="text-blue-600 dark:text-blue-400 underline">support.img@aixiaot.com</a></li>
              <li>GitHub: <a href="https://github.com/haizeigh/ai-image-tools" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">github.com/haizeigh/ai-image-tools</a></li>
            </ul>
          </section>
        </div>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6 text-center text-sm text-zinc-400">
        <p>AI Image Tools · <Link href="/" className="underline underline-offset-2 hover:text-zinc-600 dark:hover:text-zinc-300">Home</Link></p>
      </footer>
    </div>
  )
}

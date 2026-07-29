'use client'

import Link from 'next/link'
import { ArrowLeft, FileText } from 'lucide-react'

export default function TermsPage() {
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
            <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Terms of Service</h1>
            <p className="text-sm text-zinc-400">Last updated: July 29, 2026</p>
          </div>
        </div>

        <div className="prose prose-zinc dark:prose-invert max-w-none space-y-6 text-zinc-600 dark:text-zinc-400">
          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">1. Acceptance of Terms</h2>
            <p>
              By accessing and using AI Image Tools ("the Service"), you agree to be bound by these Terms of Service. 
              If you do not agree to these terms, please do not use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">2. Description of Service</h2>
            <p>
              AI Image Tools provides free, browser-based image processing utilities. All processing occurs locally 
              on your device using WebAssembly, JavaScript, and related web technologies. The Service includes:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Background removal using AI neural networks</li>
              <li>Image compression and optimization</li>
              <li>Format conversion between JPG, PNG, and WebP</li>
              <li>Image resizing and cropping</li>
              <li>ID photo generation</li>
              <li>AI image upscaling</li>
              <li>Quick image resizing</li>
              <li>Optical character recognition (OCR)</li>
              <li>Interactive image cropping</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">3. Free Service</h2>
            <p>
              The Service is provided completely free of charge. There are no subscription fees, usage limits, 
              watermarks, or hidden charges. We reserve the right to introduce optional premium features in the future, 
              but the core tools will always remain free.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">4. Privacy and Data Handling</h2>
            <p>
              <strong>Your images are never uploaded to our servers.</strong> All image processing occurs entirely 
              in your web browser. We do not store, transmit, or have access to any images you process using the Service.
            </p>
            <p className="mt-2">
              For details about data collection related to analytics and advertising, please review our 
              <Link href="/privacy" className="text-blue-600 dark:text-blue-400 underline"> Privacy Policy</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">5. Acceptable Use</h2>
            <p>You agree to use the Service only for lawful purposes. You must not:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Process images that violate any applicable laws or regulations</li>
              <li>Process images that infringe on intellectual property rights of others</li>
              <li>Process images containing illegal, harmful, threatening, abusive, or otherwise objectionable content</li>
              <li>Attempt to reverse engineer, decompile, or disassemble the Service (except as permitted by the AGPL v3 license for the open source code)</li>
              <li>Use automated systems to access the Service in a manner that exceeds reasonable use</li>
              <li>Interfere with or disrupt the Service or servers/networks connected to the Service</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">6. Intellectual Property</h2>
            <p>
              <strong>Your Content:</strong> You retain all rights to images you process using the Service. 
              We claim no ownership or rights over your images.
            </p>
            <p className="mt-2">
              <strong>Our Service:</strong> The Service itself, including its design, code, and branding, 
              is protected by copyright and other intellectual property laws. The source code is available under 
              the <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">GNU Affero General Public License v3</a>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">7. Open Source License</h2>
            <p>
              The source code for AI Image Tools is open source and available on 
              <a href="https://github.com/haizeigh/ai-image-tools" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline"> GitHub</a> under 
              the AGPL v3 license. This means:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>You can view, modify, and distribute the source code</li>
              <li>If you modify and deploy the software, you must make your source code available under the same license</li>
              <li>Commercial use is permitted under the terms of the license</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">8. Disclaimer of Warranties</h2>
            <p>
              THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. 
              WE DO NOT WARRANT THAT:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>The Service will meet your specific requirements</li>
              <li>The Service will be uninterrupted, timely, secure, or error-free</li>
              <li>The results from using the Service will be accurate or reliable</li>
              <li>The quality of any processed images will meet your expectations</li>
            </ul>
            <p className="mt-2">
              Image processing quality depends on many factors including input image quality, browser capabilities, 
              and device performance. We recommend testing with non-critical images first.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">9. Limitation of Liability</h2>
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL AI IMAGE TOOLS BE LIABLE FOR ANY INDIRECT, 
              INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Loss of profits, data, or use</li>
              <li>Business interruption</li>
              <li>Damage to devices or systems</li>
              <li>Any damages arising from use or inability to use the Service</li>
            </ul>
            <p className="mt-2">
              Since all processing occurs on your device, you are responsible for ensuring your device has 
              adequate resources (memory, processing power) for image processing tasks.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">10. Advertisements</h2>
            <p>
              The Service may display advertisements provided by third-party advertising networks such as Google AdSense. 
              These advertisements help support the free operation of the Service. We are not responsible for the content 
              of advertisements or the practices of advertisers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">11. Third-Party Links</h2>
            <p>
              The Service may contain links to third-party websites or services. We are not responsible for the content, 
              privacy policies, or practices of any third-party sites. You access third-party sites at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">12. Modifications to Service</h2>
            <p>
              We reserve the right to modify, suspend, or discontinue the Service (or any part thereof) at any time 
              with or without notice. We shall not be liable to you or any third party for any modification, 
              suspension, or discontinuation of the Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">13. Changes to Terms</h2>
            <p>
              We may update these Terms of Service from time to time. The updated version will be posted on this page 
              with a revised date. Your continued use of the Service after changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">14. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with applicable laws, 
              without regard to conflict of law principles.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">15. Contact</h2>
            <p>
              For questions about these Terms of Service, please contact us at:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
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

'use client'

import Link from 'next/link'
import { ArrowLeft, Mail, MessageSquare, Bug, Lightbulb, HelpCircle } from 'lucide-react'

export default function ContactPage() {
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
            <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Contact Us</h1>
            <p className="text-sm text-zinc-400">We'd love to hear from you</p>
          </div>
        </div>

        <div className="space-y-8 text-zinc-600 dark:text-zinc-400">
          <section>
            <p className="leading-relaxed">
              Whether you have a question, found a bug, want to suggest a feature, or just want to say hello — 
              we're here to help. As a small independent project, we personally read and respond to every message.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">Get in Touch</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href="mailto:support.img@aixiaot.com"
                className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-all block"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center mb-3">
                  <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold text-zinc-800 dark:text-zinc-200 mb-1">Email</h3>
                <p className="text-sm">support.img@aixiaot.com</p>
                <p className="text-xs text-zinc-400 mt-2">Best for detailed questions, bug reports, and feature requests. We typically respond within 24-48 hours.</p>
              </a>

              <a
                href="https://github.com/haizeigh/ai-image-tools/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-all block"
              >
                <div className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-3">
                  <MessageSquare className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
                </div>
                <h3 className="font-semibold text-zinc-800 dark:text-zinc-200 mb-1">GitHub Issues</h3>
                <p className="text-sm">Report bugs or suggest features</p>
                <p className="text-xs text-zinc-400 mt-2">Best for technical issues, feature requests, and community discussion. Public tracking of known issues.</p>
              </a>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">What to Contact Us About</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Bug className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-zinc-800 dark:text-zinc-200">Bug Reports</h3>
                  <p className="text-sm leading-relaxed">
                    Found something that doesn't work as expected? Please include: your browser and version, 
                    operating system, steps to reproduce the issue, and what you expected to happen. 
                    Screenshots are helpful!
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-zinc-800 dark:text-zinc-200">Feature Requests</h3>
                  <p className="text-sm leading-relaxed">
                    Have an idea for a new tool or improvement? We'd love to hear it. 
                    Popular requests from users have shaped our roadmap — many of our current features 
                    came from user suggestions.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-zinc-800 dark:text-zinc-200">Questions & Support</h3>
                  <p className="text-sm leading-relaxed">
                    Not sure how to use a tool? Check our <Link href="/blog" className="text-blue-600 dark:text-blue-400 underline">Guides & Tutorials</Link> first — 
                    they cover most common questions. Still stuck? Email us and we'll help you out.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">Before You Contact Us</h2>
            <p className="leading-relaxed mb-3">
              To help us respond faster, please check these resources first:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <Link href="/blog" className="text-blue-600 dark:text-blue-400 underline">Guides & Tutorials</Link> — 
                Step-by-step instructions for all tools, tips, and troubleshooting
              </li>
              <li>
                <Link href="/privacy" className="text-blue-600 dark:text-blue-400 underline">Privacy Policy</Link> — 
                Questions about data handling and privacy
              </li>
              <li>
                <Link href="/terms" className="text-blue-600 dark:text-blue-400 underline">Terms of Service</Link> — 
                Usage terms and legal information
              </li>
              <li>
                <a href="https://github.com/haizeigh/ai-image-tools/issues" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">
                  GitHub Issues
                </a> — 
                Check if your bug has already been reported
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">Response Time</h2>
            <p className="leading-relaxed">
              We aim to respond to all inquiries within 24-48 hours. Complex technical issues may take longer 
              as we investigate and test fixes. For urgent bugs affecting many users, we prioritize fixes 
              and typically release updates within a few days.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">Business Inquiries</h2>
            <p className="text-sm leading-relaxed">
              For partnership opportunities, advertising inquiries, or other business matters, 
              please email <a href="mailto:support.img@aixiaot.com" className="text-blue-600 dark:text-blue-400 underline">support.img@aixiaot.com</a> with 
              "Business Inquiry" in the subject line.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6 text-center text-sm text-zinc-400">
        <p>AI Image Tools · <Link href="/" className="underline underline-offset-2 hover:text-zinc-600 dark:hover:text-zinc-300">Home</Link></p>
      </footer>
    </div>
  )
}

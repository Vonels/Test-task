import Link from "next/link";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Container from "@/components/layout/Container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Background Blur */}
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl" />

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
              <Sparkles size={16} />
              AI Powered
            </div>

            <h1 className="text-5xl font-extrabold leading-tight lg:text-7xl">
              Generate
              <br />
              Professional
              <br />
              Emails with AI
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
              Create polished, personalized emails in seconds using AI. Save
              hours every week and communicate with confidence.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link href="/register">Get Started</Link>
              </Button>

              <Button size="lg" variant="outline" asChild>
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-zinc-400">
              <span>✓ AI Powered</span>
              <span>✓ Fast</span>
              <span>✓ Secure</span>
            </div>
          </div>

          {/* Right */}

          <Card className="rounded-3xl border-white/10 bg-zinc-900/80 p-8 shadow-2xl backdrop-blur">
            <div className="space-y-6">
              <div>
                <p className="mb-2 text-sm text-zinc-500">Topic</p>

                <div className="rounded-xl border border-zinc-700 bg-zinc-800 p-3">
                  Meeting Follow-up
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="mb-2 text-sm text-zinc-500">Tone</p>

                  <div className="rounded-xl border border-zinc-700 bg-zinc-800 p-3">
                    Professional
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm text-zinc-500">Length</p>

                  <div className="rounded-xl border border-zinc-700 bg-zinc-800 p-3">
                    Medium
                  </div>
                </div>
              </div>

              <Button className="w-full">Generate Email</Button>

              <div className="rounded-xl border border-zinc-700 bg-zinc-800 p-5 text-sm leading-7 text-zinc-300">
                Dear John,
                <br />
                <br />
                Thank you for taking the time to meet with us today. I truly
                appreciate the opportunity to discuss our collaboration...
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}

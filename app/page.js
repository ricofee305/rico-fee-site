import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-6">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-2">Rico Fee</h1>
        <p className="text-lg text-gray-400">Miami-made and based producer</p>
      </header>

      <section className="mb-16">
        <h2 className="text-3xl font-semibold mb-6 text-center">Featured Beats</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-zinc-900 rounded-2xl shadow-md">
            <CardContent className="p-4">
              <h3 className="text-xl font-semibold mb-2">Numbers</h3>
              <audio controls className="w-full mb-3">
                <source src="/numbers.mp3" type="audio/mp3" />
              </audio>
              <div className="flex justify-between items-center">
                <span className="text-green-400 font-bold">$49.99</span>
                <Button className="bg-green-500 hover:bg-green-600 text-white">
                  Buy Now
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 rounded-2xl shadow-md">
            <CardContent className="p-4">
              <h3 className="text-xl font-semibold mb-2">Comet</h3>
              <audio controls className="w-full mb-3">
                <source src="/comet.mp3" type="audio/mp3" />
              </audio>
              <div className="flex justify-between items-center">
                <span className="text-green-400 font-bold">$49.99</span>
                <Button className="bg-green-500 hover:bg-green-600 text-white">
                  Buy Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mb-16 text-center">
        <h2 className="text-3xl font-semibold mb-4">Contact Rico Fee</h2>
        <p className="text-gray-400 mb-4">Have questions or want to collab? Drop a message below.</p>
        <form className="max-w-xl mx-auto grid gap-4">
          <Input placeholder="Your Name" />
          <Input placeholder="Your Email" type="email" />
          <textarea
            placeholder="Your Message"
            rows={5}
            className="rounded-xl p-3 bg-zinc-800 text-white resize-none"
          />
          <Button className="bg-white text-black hover:bg-gray-200">Send Message</Button>
        </form>
      </section>

      <footer className="text-center text-gray-500 text-sm mt-12">
        &copy; {new Date().getFullYear()} Rico Fee. All rights reserved.
      </footer>
    </main>
  );
}

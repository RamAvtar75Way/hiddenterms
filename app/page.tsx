"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldAlert, FileSearch, Sparkles, ArrowRight, Link as LinkIcon, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { useDocStore } from "@/store/useDocStore";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const { setInputText, setInputUrl, startAnalysis } = useDocStore();
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");

  const handleAnalyze = async () => {
    // Basic validation
    if (!text && !url) return;

    // In a real app, we'd trigger the analysis here or in the dashboard
    // For now, save to store and navigate
    if (text) setInputText(text);
    if (url) setInputUrl(url);

    startAnalysis();
    router.push("/dashboard");
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/20 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-purple-600/10 blur-[100px] rounded-full -z-10" />

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-pulse"
        >
          <Sparkles className="w-4 h-4" />
          <span>AI-Powered Legal Assistant</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text"
        >
          Decode the <span className="text-primary">Fine Print</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl text-muted-foreground max-w-2xl mb-12"
        >
          Don't agree to what you don't understand. Our AI exposes hidden risks, summarizes obligations, and simplifies complex policies in seconds.
        </motion.p>

        {/* Input Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-3xl"
        >
          <Card className="border-primary/20 bg-background/60 backdrop-blur-xl shadow-2xl shadow-primary/10">
            <CardContent className="p-6">
              <Tabs defaultValue="text" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="text" className="flex items-center gap-2">
                    <FileText className="w-4 h-4" /> Paste Text
                  </TabsTrigger>
                  <TabsTrigger value="url" className="flex items-center gap-2">
                    <LinkIcon className="w-4 h-4" /> Paste URL
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="text" className="space-y-4">
                  <Textarea
                    placeholder="Paste your contract, terms, or policy here..."
                    className="min-h-[200px] resize-none text-base bg-muted/30 focus:bg-background transition-colors"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                  />
                  <Button size="lg" className="w-full text-base font-semibold shadow-lg shadow-primary/25" onClick={handleAnalyze}>
                    Analyze Text <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </TabsContent>

                <TabsContent value="url" className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="https://example.com/privacy-policy"
                      className="h-12 text-base bg-muted/30 focus:bg-background transition-colors"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                    />
                  </div>
                  <Button size="lg" className="w-full text-base font-semibold shadow-lg shadow-primary/25" onClick={handleAnalyze}>
                    Fetch & Analyze <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>

        {/* Features Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 w-full max-w-5xl">
          <FeatureCard
            icon={<ShieldAlert className="w-8 h-8 text-orange-500" />}
            title="Risk Detection"
            description="Instantly flag high-risk clauses that could cost you money or privacy."
            delay={0.4}
          />
          <FeatureCard
            icon={<FileSearch className="w-8 h-8 text-blue-500" />}
            title="Plain English"
            description="Translates valid legalese into boring, simple English you can actually read."
            delay={0.5}
          />
          <FeatureCard
            icon={<Sparkles className="w-8 h-8 text-purple-500" />}
            title="Smart Summary"
            description="Get the TL;DR version of any document in seconds."
            delay={0.6}
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center text-center p-6 rounded-2xl bg-muted/10 border border-primary/10 hover:bg-muted/20 transition-colors"
    >
      <div className="mb-4 p-3 rounded-xl bg-background shadow-sm border border-border/50">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </motion.div>
  )
}

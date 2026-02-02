"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDocStore } from "@/store/useDocStore";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, CheckCircle, FileText, AlertCircle, Shield, ArrowLeft } from "lucide-react";
import { analyzeDocAction } from "@/actions/analyzeDoc";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
    const { inputText, inputUrl, inputMode, isAnalyzing, analysisResult, setAnalysisResult, startAnalysis } = useDocStore();
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Redirection if no input
        if (!inputText && !inputUrl && !analysisResult) {
            router.push("/");
            return;
        }

        const performAnalysis = async () => {
            if (isAnalyzing && !analysisResult) {
                const input = inputMode === "url" ? inputUrl : inputText;
                try {
                    const res = await analyzeDocAction(input, inputMode);
                    if (res.success && res.data) {
                        setAnalysisResult(res.data);
                    } else {
                        setError(res.error || "Unknown error");
                    }
                } catch (e) {
                    setError("Failed to connect to server.");
                }
            }
        };

        performAnalysis();
    }, [isAnalyzing, inputText, inputUrl, inputMode, analysisResult, router, setAnalysisResult]);

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <AlertCircle className="h-16 w-16 text-destructive mb-4" />
                <h2 className="text-2xl font-bold text-destructive">Analysis Failed</h2>
                <p className="text-muted-foreground mt-2 max-w-md">{error}</p>
                <Button onClick={() => router.push("/")} className="mt-6" variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Try Again
                </Button>
            </div>
        );
    }

    if (!analysisResult) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[80vh] bg-background">
                <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-primary mb-8 shadow-[0_0_30px_rgba(124,58,237,0.5)]"></div>
                <h2 className="text-3xl font-bold animate-pulse bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">Analyzing Document...</h2>
                <p className="text-muted-foreground mt-4 text-lg">Our AI is reading the fine print so you don't have to.</p>
                <div className="mt-8 flex gap-2">
                    <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="h-2 w-2 bg-primary rounded-full animate-bounce"></span>
                </div>
            </div>
        );
    }

    const { summary, risks, score, breakdown } = analysisResult;

    // Determine risk color
    const getRiskColor = (s: number) => {
        if (s < 30) return "text-green-500";
        if (s < 70) return "text-yellow-500";
        return "text-red-500";
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="mb-8 flex items-center justify-between">
                <Button variant="ghost" onClick={() => router.push("/")} className="gap-2 pl-0 hover:pl-2 transition-all">
                    <ArrowLeft className="h-4 w-4" /> New Analysis
                </Button>
                <div className="text-sm text-muted-foreground">ID: {analysisResult.docId.slice(-6)}</div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Summary & Stats */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Risk Score Card */}
                    <Card className="border-t-4 border-t-primary shadow-xl bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="text-center text-lg uppercase tracking-widest text-muted-foreground">Risk Score</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center">
                            <div className={`text-6xl font-black ${getRiskColor(score)} drop-shadow-lg`}>
                                {score}
                                <span className="text-2xl text-muted-foreground font-normal">/100</span>
                            </div>
                            <div className="mt-2 text-sm font-medium">
                                {score < 30 ? "Safe to Sign" : score < 70 ? "Proceed with Caution" : "High Risk Detected"}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Summary Card */}
                    <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5 text-primary" /> Summary</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="prose dark:prose-invert text-sm text-muted-foreground leading-relaxed">
                                {summary}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Critical Risks */}
                    {risks.length > 0 && (
                        <Card className="border-red-500/20 shadow-lg bg-red-500/5">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-red-500">
                                    <AlertTriangle className="h-5 w-5" /> Critical Risks
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {risks.slice(0, 3).map((risk: any, i: number) => (
                                    <div key={i} className="flex gap-3 items-start p-3 rounded-lg bg-background/50 border border-red-500/10">
                                        <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                                        <div>
                                            <div className="font-semibold text-sm text-red-400 mb-1">{risk.riskLevel} ALERT</div>
                                            <p className="text-sm text-foreground/80">{risk.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Right Column: Detailed Breakdown */}
                <div className="lg:col-span-2">
                    <Tabs defaultValue="breakdown" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 mb-6">
                            <TabsTrigger value="breakdown">Clause Breakdown</TabsTrigger>
                            <TabsTrigger value="full">Full Text</TabsTrigger>
                        </TabsList>

                        <TabsContent value="breakdown" className="space-y-4">
                            <ScrollArea className="h-[700px] pr-4">
                                {breakdown.map((item: any, idx: number) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                    >
                                        <Card className={`mb-4 border-l-4 transition-all hover:shadow-md ${item.risk === 'HIGH' ? 'border-l-red-500 bg-red-500/5' :
                                            item.risk === 'MEDIUM' ? 'border-l-yellow-500 bg-yellow-500/5' :
                                                'border-l-green-500 bg-green-500/5'
                                            }`}>
                                            <CardContent className="p-5">
                                                <div className="flex justify-between items-start mb-3">
                                                    <Badge variant={item.risk === 'HIGH' ? 'destructive' : item.risk === 'MEDIUM' ? 'secondary' : 'outline'}>
                                                        {item.risk} RISK
                                                    </Badge>
                                                    <span className="text-xs text-muted-foreground">Clause {idx + 1}</span>
                                                </div>

                                                <div className="mb-4">
                                                    <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-1">Plain English</h4>
                                                    <p className="text-lg font-medium text-foreground">{item.simplified}</p>
                                                </div>

                                                <div className="mb-4">
                                                    <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-1">Original Text</h4>
                                                    <p className="text-sm text-muted-foreground font-mono bg-muted/30 p-2 rounded">{item.original}</p>
                                                </div>

                                                {item.explanation && (
                                                    <div className="flex gap-2 text-sm text-foreground/80 bg-background/50 p-2 rounded border">
                                                        <Shield className="h-4 w-4 shrink-0 text-primary" />
                                                        <span>{item.explanation}</span>
                                                    </div>
                                                )}
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                            </ScrollArea>
                        </TabsContent>

                        <TabsContent value="full">
                            <Card>
                                <CardContent className="p-6">
                                    <p className="text-muted-foreground italic">Full text view not implemented in demo (content is chopped for analysis).</p>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    );
}

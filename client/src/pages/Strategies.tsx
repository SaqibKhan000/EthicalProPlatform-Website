import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { TrendingUp, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Strategies() {
  const [search, setSearch] = useState("");
  const strategiesQuery = trpc.strategies.list.useQuery();
  const strategies = strategiesQuery.data || [];

  const filteredStrategies = strategies.filter((strategy) =>
    strategy.title.toLowerCase().includes(search.toLowerCase()) ||
    strategy.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Trading Strategies</h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            Proven trading strategies from experienced professionals
          </p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Input
            placeholder="Search strategies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1"
          />
          <Button variant="outline">Filter</Button>
        </div>

        {/* Strategies Grid */}
        {strategiesQuery.isLoading ? (
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="border-slate-200 dark:border-slate-800 animate-pulse">
                <CardHeader>
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : filteredStrategies.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredStrategies.map((strategy) => (
              <Card
                key={strategy.id}
                className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <CardTitle className="text-base">{strategy.title}</CardTitle>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 rounded-full bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 text-xs font-medium capitalize">
                        {strategy.riskLevel} Risk
                      </span>
                    </div>
                  </div>
                  <CardDescription className="line-clamp-3">{strategy.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {strategy.category && (
                      <span className="px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-medium">
                        {strategy.category}
                      </span>
                    )}
                    {strategy.expectedReturn && (
                      <span className="px-2 py-1 rounded-full bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs font-medium">
                        {strategy.expectedReturn}
                      </span>
                    )}
                  </div>

                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {strategy.content ? strategy.content.substring(0, 100) + "..." : "Learn more about this strategy"}
                    </p>
                  </div>

                  <Button className="w-full gap-2">
                    View Strategy <ArrowRight className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <TrendingUp className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No strategies found</h3>
            <p className="text-slate-600 dark:text-slate-300">
              {search ? "Try adjusting your search" : "Check back soon for new strategies"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

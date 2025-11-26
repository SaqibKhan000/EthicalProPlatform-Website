import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Briefcase, Star, Clock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Services() {
  const [search, setSearch] = useState("");
  const servicesQuery = trpc.services.list.useQuery();
  const services = servicesQuery.data || [];

  const filteredServices = services.filter((service) =>
    service.title.toLowerCase().includes(search.toLowerCase()) ||
    service.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Professional Services</h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            Expert consulting, development, and training services
          </p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Input
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1"
          />
          <Button variant="outline">Filter</Button>
        </div>

        {/* Services Grid */}
        {servicesQuery.isLoading ? (
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="border-slate-200 dark:border-slate-800 animate-pulse">
                <div className="h-40 bg-slate-200 dark:bg-slate-700 rounded-t-lg"></div>
                <CardHeader>
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : filteredServices.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredServices.map((service) => (
              <Card
                key={service.id}
                className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition overflow-hidden"
              >
                {service.imageUrl ? (
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-40 object-cover"
                  />
                ) : (
                  <div className="w-full h-40 bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                    <Briefcase className="w-12 h-12 text-white opacity-50" />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <CardTitle className="text-base">{service.title}</CardTitle>
                    {service.rating && (
                      <div className="flex items-center gap-1 whitespace-nowrap">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{service.rating}</span>
                      </div>
                    )}
                  </div>
                  <CardDescription className="line-clamp-2">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 text-xs font-medium">
                      {service.category}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                    {service.duration && (
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{service.duration} mins</span>
                      </div>
                    )}
                    {service.price && (
                      <div className="font-semibold text-slate-900 dark:text-white">
                        ${(service.price / 100).toFixed(2)}
                      </div>
                    )}
                  </div>

                  <Button className="w-full gap-2">
                    Book Service <ArrowRight className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Briefcase className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No services found</h3>
            <p className="text-slate-600 dark:text-slate-300">
              {search ? "Try adjusting your search" : "Check back soon for new services"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

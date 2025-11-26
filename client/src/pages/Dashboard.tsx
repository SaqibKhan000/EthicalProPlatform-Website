import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { BookOpen, TrendingUp, Briefcase, Clock, Star, Users } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const { user } = useAuth();
  const coursesQuery = trpc.courses.list.useQuery();
  const servicesQuery = trpc.services.list.useQuery();
  const strategiesQuery = trpc.strategies.list.useQuery();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Welcome back, {user?.name || "Learner"}!
          </h1>
          <p className="text-slate-600 dark:text-slate-300">
            Continue your learning journey and explore new opportunities
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-600" />
                Courses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-slate-600 dark:text-slate-400">Enrolled</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Clock className="w-4 h-4 text-green-600" />
                Learning Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0h</div>
              <p className="text-xs text-slate-600 dark:text-slate-400">This week</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-purple-600" />
                Strategies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-slate-600 dark:text-slate-400">Saved</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-600" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-slate-600 dark:text-slate-400">Earned</p>
            </CardContent>
          </Card>
        </div>

        {/* Featured Courses */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Featured Courses</h2>
            <Link href="/courses">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </div>

          {coursesQuery.isLoading ? (
            <div className="grid md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="border-slate-200 dark:border-slate-800 animate-pulse">
                  <CardHeader>
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : coursesQuery.data && coursesQuery.data.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-4">
              {coursesQuery.data.slice(0, 3).map((course) => (
                <Card key={course.id} className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition">
                  {course.thumbnailUrl && (
                    <img
                      src={course.thumbnailUrl}
                      alt={course.title}
                      className="w-full h-40 object-cover rounded-t-lg"
                    />
                  )}
                  <CardHeader>
                    <CardTitle className="text-base">{course.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">{course.level}</span>
                      {course.rating && (
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          {course.rating}
                        </span>
                      )}
                    </div>
                    <Button className="w-full">Enroll Now</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-slate-200 dark:border-slate-800">
              <CardContent className="py-8 text-center">
                <p className="text-slate-600 dark:text-slate-300">No courses available yet</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Trading Strategies */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Trading Strategies</h2>
            <Link href="/strategies">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </div>

          {strategiesQuery.isLoading ? (
            <div className="grid md:grid-cols-2 gap-4">
              {[1, 2].map((i) => (
                <Card key={i} className="border-slate-200 dark:border-slate-800 animate-pulse">
                  <CardHeader>
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : strategiesQuery.data && strategiesQuery.data.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              {strategiesQuery.data.slice(0, 2).map((strategy) => (
                <Card key={strategy.id} className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition">
                  <CardHeader>
                    <CardTitle className="text-base">{strategy.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{strategy.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-medium">
                        {strategy.riskLevel}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400">{strategy.category}</span>
                    </div>
                    <Button variant="outline" className="w-full">Learn More</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-slate-200 dark:border-slate-800">
              <CardContent className="py-8 text-center">
                <p className="text-slate-600 dark:text-slate-300">No strategies available yet</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Services */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Professional Services</h2>
            <Link href="/services">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </div>

          {servicesQuery.isLoading ? (
            <div className="grid md:grid-cols-2 gap-4">
              {[1, 2].map((i) => (
                <Card key={i} className="border-slate-200 dark:border-slate-800 animate-pulse">
                  <CardHeader>
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : servicesQuery.data && servicesQuery.data.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              {servicesQuery.data.slice(0, 2).map((service) => (
                <Card key={service.id} className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition">
                  {service.imageUrl && (
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      className="w-full h-40 object-cover rounded-t-lg"
                    />
                  )}
                  <CardHeader>
                    <CardTitle className="text-base">{service.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">{service.category}</span>
                      {service.rating && (
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          {service.rating}
                        </span>
                      )}
                    </div>
                    <Button className="w-full">Book Service</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-slate-200 dark:border-slate-800">
              <CardContent className="py-8 text-center">
                <p className="text-slate-600 dark:text-slate-300">No services available yet</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PageHeader } from '@/components/admin/page-header';
import { Users, Image as ImageIcon, ThumbsUp, Eye } from 'lucide-react';
import { siteConfig } from '@/lib/data';

export default function AdminDashboardPage() {
  const stats = [
    {
      title: 'Total Projects',
      value: siteConfig.projects.items.length,
      icon: ImageIcon,
      description: 'The number of projects in your portfolio',
    },
    {
      title: 'Testimonials',
      value: siteConfig.testimonials.items.length,
      icon: ThumbsUp,
      description: 'The number of client testimonials',
    },
    {
      title: 'Team Members',
      value: '5',
      icon: Users,
      description: 'The number of active team members',
    },
    {
      title: 'Page Views',
      value: '12.4k',
      icon: Eye,
      description: 'Total visits this month',
    },
  ];
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Here's a quick overview of your website."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Welcome to Your CMS</CardTitle>
            <CardDescription>
              You can manage all aspects of your Karni Interior website from this dashboard.
              Use the navigation on the left to edit content, manage projects, and control user access.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>To get started, try updating the hero section text in the 'Content' tab or adding a new project under 'Projects'.</p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

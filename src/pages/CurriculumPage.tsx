import DashboardLayout from "@/components/DashboardLayout";
import { syllabusData, activityUploads } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, CheckCircle, Clock, AlertCircle, BookOpen, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const statusColor = {
  "on-track": "text-success bg-success/10",
  "behind": "text-destructive bg-destructive/10",
  "ahead": "text-primary bg-primary/10",
};

const CurriculumPage = () => {
  const { toast } = useToast();

  const handleUploadActivity = () => {
    toast({
      title: "Upload Activity",
      description: "Opening file upload dialog...",
    });
  };

  return (
    <DashboardLayout role="teacher">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Curriculum Management</h1>
            <p className="text-sm text-muted-foreground">Track syllabus progress and manage activities</p>
          </div>
          <div className="flex gap-2">
            <Select defaultValue="all">
              <SelectTrigger className="w-32 h-8">
                <Filter className="h-3.5 w-3.5 mr-1" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                <SelectItem value="math">Mathematics</SelectItem>
                <SelectItem value="physics">Physics</SelectItem>
                <SelectItem value="chemistry">Chemistry</SelectItem>
              </SelectContent>
            </Select>
            <Button size="sm" onClick={handleUploadActivity}><Upload className="h-4 w-4 mr-1" /> Upload Activity</Button>
          </div>
        </div>

        {/* Completion Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Card>
            <CardContent className="pt-4 pb-3 text-center">
              <p className="text-2xl font-bold text-primary">5</p>
              <p className="text-xs text-muted-foreground">Total Subjects</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 pb-3 text-center">
              <p className="text-2xl font-bold text-success">70%</p>
              <p className="text-xs text-muted-foreground">Avg Progress</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 pb-3 text-center">
              <p className="text-2xl font-bold text-foreground">3</p>
              <p className="text-xs text-muted-foreground">On Track</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 pb-3 text-center">
              <p className="text-2xl font-bold text-destructive">1</p>
              <p className="text-xs text-muted-foreground">Behind</p>
            </CardContent>
          </Card>
        </div>

        {/* Syllabus Tracker */}
        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <BookOpen className="h-4 w-4" /> Syllabus Tracker
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {syllabusData.map((item) => (
              <div key={item.id} className="p-4 rounded-lg border hover:shadow-sm transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium text-sm">{item.subject}</p>
                    <p className="text-xs text-muted-foreground">{item.chapter} · Due: {item.dueDate}</p>
                  </div>
                  <Badge className={`text-xs capitalize ${statusColor[item.status]}`} variant="outline">
                    {item.status.replace("-", " ")}
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <Progress value={item.progress} className="h-2 flex-1" />
                  <span className="text-sm font-semibold text-primary">{item.progress}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Activity Uploads */}
        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle className="text-base">Activity Uploads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activityUploads.map((item) => (
                <div key={item.id} className="p-4 rounded-lg border hover:shadow-sm transition-shadow space-y-3">
                  <div className="flex items-start justify-between">
                    <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${
                      item.status === "completed" ? "bg-success/10" : item.status === "pending" ? "bg-warning/10" : "bg-destructive/10"
                    }`}>
                      {item.status === "completed" ? <CheckCircle className="h-4 w-4 text-success" /> :
                       item.status === "pending" ? <Clock className="h-4 w-4 text-warning" /> :
                       <AlertCircle className="h-4 w-4 text-destructive" />}
                    </div>
                    <Badge
                      variant={item.status === "completed" ? "default" : item.status === "pending" ? "secondary" : "destructive"}
                      className="text-xs capitalize"
                    >
                      {item.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.subject} · {item.uploadDate}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{item.submissions} submissions</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default CurriculumPage;

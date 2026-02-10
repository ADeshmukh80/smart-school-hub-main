import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { attendanceStudentList, calendarAttendance, classAttendanceSummary } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Download, Save, Calendar as CalendarIcon, Users, CheckCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AttendancePage = () => {
  const { toast } = useToast();
  const [students, setStudents] = useState(attendanceStudentList);

  const toggleStatus = (id: number) => {
    setStudents(prev =>
      prev.map(s => s.id === id ? {
        ...s, status: s.status === "present" ? "absent" as const : "present" as const
      } : s)
    );
  };

  const presentCount = students.filter(s => s.status === "present").length;
  const absentCount = students.filter(s => s.status === "absent").length;

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Exporting attendance records as CSV...",
    });
  };

  const handleSave = () => {
    toast({
      title: "Attendance Saved",
      description: "Attendance data has been saved successfully.",
    });
  };

  return (
    <DashboardLayout role="teacher">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Attendance</h1>
            <p className="text-sm text-muted-foreground">Mark and manage attendance records</p>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={handleExport}><Download className="h-4 w-4 mr-1" /> Export</Button>
            <Button size="sm" onClick={handleSave}><Save className="h-4 w-4 mr-1" /> Save</Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Card>
            <CardContent className="pt-4 pb-3 flex items-center gap-3">
              <Users className="h-8 w-8 text-primary" />
              <div>
                <p className="text-lg font-bold">{students.length}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 pb-3 flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-success" />
              <div>
                <p className="text-lg font-bold">{presentCount}</p>
                <p className="text-xs text-muted-foreground">Present</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 pb-3 flex items-center gap-3">
              <XCircle className="h-8 w-8 text-destructive" />
              <div>
                <p className="text-lg font-bold">{absentCount}</p>
                <p className="text-xs text-muted-foreground">Absent</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 pb-3 flex items-center gap-3">
              <CalendarIcon className="h-8 w-8 text-info" />
              <div>
                <p className="text-lg font-bold">{((presentCount / students.length) * 100).toFixed(0)}%</p>
                <p className="text-xs text-muted-foreground">Rate</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Marking UI */}
          <Card className="lg:col-span-2 animate-slide-up">
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base">Mark Attendance</CardTitle>
              <Select defaultValue="10-A">
                <SelectTrigger className="w-28 h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10-A">Class 10-A</SelectItem>
                  <SelectItem value="9-B">Class 9-B</SelectItem>
                  <SelectItem value="12-A">Class 12-A</SelectItem>
                  <SelectItem value="8-C">Class 8-C</SelectItem>
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {students.map((student) => (
                  <div
                    key={student.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-colors cursor-pointer ${
                      student.status === "present" ? "bg-success/5 border-success/20" :
                      student.status === "absent" ? "bg-destructive/5 border-destructive/20" :
                      "bg-warning/5 border-warning/20"
                    }`}
                    onClick={() => toggleStatus(student.id)}
                  >
                    <Checkbox
                      checked={student.status === "present"}
                      className="data-[state=checked]:bg-success data-[state=checked]:border-success"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{student.name}</p>
                      <p className="text-xs text-muted-foreground">Roll No: {student.rollNo}</p>
                    </div>
                    <Badge
                      variant={student.status === "present" ? "default" : student.status === "absent" ? "destructive" : "secondary"}
                      className="text-xs capitalize"
                    >
                      {student.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Calendar */}
          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle className="text-base">February 2026</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1 text-center">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                  <span key={i} className="text-xs font-medium text-muted-foreground py-1">{d}</span>
                ))}
                {/* Feb 2026 starts on Sunday */}
                {Array.from({ length: 28 }, (_, i) => {
                  const day = i + 1;
                  const dateStr = `2026-02-${String(day).padStart(2, "0")}`;
                  const status = calendarAttendance[dateStr];
                  return (
                    <div
                      key={day}
                      className={`aspect-square flex items-center justify-center rounded-md text-xs font-medium transition-colors ${
                        status === "present" ? "bg-success/20 text-success" :
                        status === "absent" ? "bg-destructive/20 text-destructive" :
                        status === "late" ? "bg-warning/20 text-warning" :
                        status === "holiday" ? "bg-muted text-muted-foreground" :
                        day > 9 ? "text-muted-foreground/40" : "text-foreground"
                      }`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 flex flex-wrap gap-3 text-xs">
                <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-success/40" /> Present</span>
                <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-destructive/40" /> Absent</span>
                <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-warning/40" /> Late</span>
                <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-muted" /> Holiday</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AttendancePage;

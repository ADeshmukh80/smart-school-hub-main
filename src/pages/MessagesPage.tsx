import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Send, Search, MessageSquare, Archive, Trash2 } from "lucide-react";

interface Message {
  id: number;
  sender: string;
  senderRole: string;
  subject: string;
  preview: string;
  timestamp: string;
  read: boolean;
  archived: boolean;
}

const MessagesPage = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "Rajesh Kumar",
      senderRole: "Teacher",
      subject: "Priya's Performance Update",
      preview: "Priya is doing great in class. Her recent math test score was excellent...",
      timestamp: "2 hours ago",
      read: false,
      archived: false,
    },
    {
      id: 2,
      sender: "School Admin",
      senderRole: "Admin",
      subject: "Attendance Reminder",
      preview: "Please ensure your ward's attendance is maintained above 75% for the semester...",
      timestamp: "1 day ago",
      read: true,
      archived: false,
    },
    {
      id: 3,
      sender: "Parent Coordinator",
      senderRole: "Teacher",
      subject: "Parent-Teacher Meeting",
      preview: "We have scheduled parent-teacher meeting for next Friday at 4 PM...",
      timestamp: "3 days ago",
      read: true,
      archived: false,
    },
    {
      id: 4,
      sender: "Sports Committee",
      senderRole: "Admin",
      subject: "Sports Day Registration",
      preview: "Sports day is coming up next month. Students can register for various events...",
      timestamp: "1 week ago",
      read: true,
      archived: true,
    },
  ]);

  const selectedMsg = messages.find(m => m.id === selectedMessage);
  const filteredMessages = messages.filter(m =>
    !m.archived && (
      m.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.subject.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handleSendReply = () => {
    if (!replyText.trim()) {
      toast({
        title: "Empty Reply",
        description: "Please type a message before sending.",
        variant: "destructive" as const,
      });
      return;
    }

    toast({
      title: "Reply Sent",
      description: "Your reply has been sent successfully.",
    });
    setReplyText("");
  };

  const handleArchive = (messageId: number) => {
    setMessages(messages.map(m =>
      m.id === messageId ? { ...m, archived: true } : m
    ));
    setSelectedMessage(null);
    toast({
      title: "Archived",
      description: "Message has been archived.",
    });
  };

  const handleDelete = (messageId: number) => {
    setMessages(messages.filter(m => m.id !== messageId));
    setSelectedMessage(null);
    toast({
      title: "Deleted",
      description: "Message has been permanently deleted.",
      variant: "destructive" as const,
    });
  };

  const handleMarkAsRead = (messageId: number) => {
    setMessages(messages.map(m =>
      m.id === messageId ? { ...m, read: true } : m
    ));
  };

  const unreadCount = messages.filter(m => !m.read && !m.archived).length;

  return (
    <DashboardLayout role="parent">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Messages</h1>
            <p className="text-sm text-muted-foreground">
              {unreadCount > 0 ? `You have ${unreadCount} unread message(s)` : "All caught up!"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Messages List */}
          <Card className="lg:col-span-1 animate-slide-up">
            <CardHeader>
              <CardTitle className="text-base">Inbox</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search messages..."
                  className="pl-8 h-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                {filteredMessages.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageSquare className="h-12 w-12 text-muted-foreground/30 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">No messages found</p>
                  </div>
                ) : (
                  filteredMessages.map((message) => (
                    <div
                      key={message.id}
                      onClick={() => {
                        setSelectedMessage(message.id);
                        handleMarkAsRead(message.id);
                      }}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedMessage === message.id
                          ? "bg-primary/5 border-primary"
                          : !message.read
                          ? "bg-muted/50 border-muted hover:border-muted-foreground"
                          : "hover:bg-muted/30"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <p className={`text-sm font-medium ${!message.read ? "font-bold" : ""}`}>
                          {message.sender}
                        </p>
                        {!message.read && <div className="h-2 w-2 rounded-full bg-primary" />}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">{message.subject}</p>
                      <p className="text-xs text-muted-foreground mt-1">{message.timestamp}</p>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Message Detail */}
          <Card className="lg:col-span-2 animate-slide-up">
            {selectedMsg ? (
              <>
                <CardHeader className="flex-row items-start justify-between space-y-0">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-base">{selectedMsg.sender}</CardTitle>
                      <Badge variant="outline" className="text-xs">
                        {selectedMsg.senderRole}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedMsg.subject}</p>
                    <p className="text-xs text-muted-foreground">{selectedMsg.timestamp}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleArchive(selectedMsg.id)}
                    >
                      <Archive className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive"
                      onClick={() => handleDelete(selectedMsg.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <hr />
                <CardContent className="space-y-4 py-4">
                  <div className="p-4 rounded-lg bg-muted/30 border">
                    <p className="text-sm text-foreground whitespace-pre-wrap">
                      {selectedMsg.preview}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-medium">Reply</label>
                    <Textarea
                      placeholder="Type your reply here..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      className="min-h-24"
                    />
                    <Button 
                      onClick={handleSendReply}
                      className="gap-2"
                    >
                      <Send className="h-4 w-4" /> Send Reply
                    </Button>
                  </div>
                </CardContent>
              </>
            ) : (
              <CardContent className="flex flex-col items-center justify-center py-12">
                <MessageSquare className="h-12 w-12 text-muted-foreground/30 mb-3" />
                <p className="text-muted-foreground">Select a message to view details</p>
              </CardContent>
            )}
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MessagesPage;

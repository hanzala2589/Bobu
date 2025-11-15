import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { SiFacebook, SiInstagram, SiTiktok } from "react-icons/si";
import { MessageSquare, ThumbsUp, Clock } from "lucide-react";

export default function Community() {
  const forumPosts = [
    {
      author: "Mike Chen",
      avatar: "MC",
      time: "2 hours ago",
      title: "Tips for beginners starting Jiu-jitsu?",
      preview:
        "Hi everyone! I'm starting my first Jiu-jitsu class next week and I'm a bit nervous. Any tips for a complete beginner? What should I expect in my first session?",
      replies: 12,
      likes: 24,
      category: "Jiu-jitsu",
    },
    {
      author: "Sarah Johnson",
      avatar: "SJ",
      time: "5 hours ago",
      title: "Passed my Karate brown belt test!",
      preview:
        "Just wanted to share my excitement - I passed my brown belt test today! Thanks to everyone at DoBu for the amazing support and guidance. Next stop, black belt!",
      replies: 28,
      likes: 56,
      category: "Karate",
    },
    {
      author: "David Martinez",
      avatar: "DM",
      time: "1 day ago",
      title: "Muay Thai conditioning workouts?",
      preview:
        "Looking for recommendations on conditioning exercises to improve my Muay Thai performance. What does everyone do outside of class to stay in shape?",
      replies: 15,
      likes: 31,
      category: "Muay Thai",
    },
    {
      author: "Emily Rogers",
      avatar: "ER",
      time: "2 days ago",
      title: "Kids Judo tournament this weekend!",
      preview:
        "Reminder that the youth Judo tournament is this Saturday at 10am. Come support our junior members! It's going to be an exciting event.",
      replies: 8,
      likes: 42,
      category: "Events",
    },
    {
      author: "Tom Wilson",
      avatar: "TW",
      time: "3 days ago",
      title: "Nutrition tips for martial artists?",
      preview:
        "I've been training for 6 months and want to optimize my nutrition. What do you all eat before and after training? Any supplements you recommend?",
      replies: 19,
      likes: 38,
      category: "Fitness",
    },
  ];

  const trendingTopics = [
    { name: "Tournament Prep", posts: 24 },
    { name: "Belt Progression", posts: 18 },
    { name: "Training Tips", posts: 32 },
    { name: "Technique Discussion", posts: 27 },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 uppercase tracking-tight">
            Community & Social
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Connect with fellow martial artists, share your journey, and stay updated on gym
            events. Join the conversation and be part of our growing community.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Forum Discussions</h2>
              <Button variant="default" data-testid="button-new-post">
                New Post
              </Button>
            </div>

            {forumPosts.map((post, index) => (
              <Card
                key={index}
                className="hover-elevate cursor-pointer"
                data-testid={`card-forum-post-${index}`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarFallback>{post.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold" data-testid={`text-post-author-${index}`}>
                          {post.author}
                        </span>
                        <span className="text-sm text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.time}
                        </span>
                        <Badge variant="outline" className="ml-auto">
                          {post.category}
                        </Badge>
                      </div>
                      <h3 className="text-lg font-semibold mb-2" data-testid={`text-post-title-${index}`}>
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {post.preview}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <button className="flex items-center gap-2 hover:text-foreground hover-elevate rounded-md px-2 py-1" data-testid={`button-post-replies-${index}`}>
                      <MessageSquare className="h-4 w-4" />
                      <span>{post.replies} replies</span>
                    </button>
                    <button className="flex items-center gap-2 hover:text-foreground hover-elevate rounded-md px-2 py-1" data-testid={`button-post-likes-${index}`}>
                      <ThumbsUp className="h-4 w-4" />
                      <span>{post.likes} likes</span>
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h3 className="text-xl font-bold">Connect With Us</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-community-facebook"
                >
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover-elevate cursor-pointer">
                    <div className="p-3 bg-blue-600 rounded-full">
                      <SiFacebook className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">Facebook</div>
                      <div className="text-sm text-muted-foreground">Follow our page</div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-community-instagram"
                >
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover-elevate cursor-pointer">
                    <div className="p-3 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full">
                      <SiInstagram className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">Instagram</div>
                      <div className="text-sm text-muted-foreground">Daily updates</div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-community-tiktok"
                >
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover-elevate cursor-pointer">
                    <div className="p-3 bg-black rounded-full">
                      <SiTiktok className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">TikTok</div>
                      <div className="text-sm text-muted-foreground">Training videos</div>
                    </div>
                  </div>
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="text-xl font-bold">Trending Topics</h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover-elevate cursor-pointer"
                      data-testid={`card-trending-topic-${index}`}
                    >
                      <span className="font-medium">{topic.name}</span>
                      <Badge variant="secondary">{topic.posts} posts</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Community Guidelines</h3>
                <p className="text-sm text-muted-foreground">
                  Keep discussions respectful and supportive. Share knowledge, celebrate
                  achievements, and help fellow members grow in their martial arts journey.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

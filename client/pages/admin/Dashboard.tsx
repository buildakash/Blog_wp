import AdminLayout from "../../components/AdminLayout";

const Dashboard = () => {
  const stats = [
    { title: "Posts", count: 42, icon: "📝", color: "text-blue-600" },
    { title: "Pages", count: 8, icon: "📄", color: "text-green-600" },
    { title: "Comments", count: 127, icon: "💬", color: "text-orange-600" },
    { title: "Users", count: 15, icon: "👥", color: "text-purple-600" },
  ];

  const recentPosts = [
    {
      id: 1,
      title: "Getting Started with WordPress",
      status: "Published",
      date: "2024-01-15",
      comments: 5,
    },
    {
      id: 2,
      title: "Building a Modern Admin Interface",
      status: "Draft",
      date: "2024-01-14",
      comments: 0,
    },
    {
      id: 3,
      title: "CSS Grid vs Flexbox: When to Use Each",
      status: "Published",
      date: "2024-01-13",
      comments: 12,
    },
    {
      id: 4,
      title: "The Future of Web Development",
      status: "Pending Review",
      date: "2024-01-12",
      comments: 3,
    },
  ];

  const recentComments = [
    {
      id: 1,
      author: "John Doe",
      content: "Great article! Really helped me understand the concepts better.",
      post: "Getting Started with WordPress",
      date: "2024-01-15 14:30",
      status: "approved",
    },
    {
      id: 2,
      author: "Jane Smith",
      content: "I have a question about the implementation details...",
      post: "CSS Grid vs Flexbox",
      date: "2024-01-15 12:15",
      status: "pending",
    },
    {
      id: 3,
      author: "Bob Wilson",
      content: "This is exactly what I was looking for. Thanks!",
      post: "Building a Modern Admin Interface",
      date: "2024-01-15 10:45",
      status: "approved",
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome to your WordPress administration area
          </p>
        </div>

        {/* At a Glance Widget */}
        <div className="wp-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">At a Glance</h2>
            <button className="text-sm text-primary hover:underline">
              View All
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="bg-muted/50 rounded-lg p-4 text-center hover:bg-muted/70 transition-colors cursor-pointer"
              >
                <div className={`text-2xl mb-2 ${stat.color}`}>
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-foreground">
                  {stat.count}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.title}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Activity Widget */}
          <div className="wp-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Recent Activity</h2>
              <button className="text-sm text-primary hover:underline">
                View All Posts
              </button>
            </div>
            <div className="space-y-3">
              {recentPosts.map((post) => (
                <div
                  key={post.id}
                  className="border-l-4 border-primary/20 pl-4 py-2 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground hover:text-primary cursor-pointer">
                        {post.title}
                      </h3>
                      <div className="flex items-center space-x-3 text-sm text-muted-foreground mt-1">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            post.status === "Published"
                              ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                              : post.status === "Draft"
                              ? "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300"
                              : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                          }`}
                        >
                          {post.status}
                        </span>
                        <span>{post.date}</span>
                        <span>{post.comments} comments</span>
                      </div>
                    </div>
                    <button className="text-muted-foreground hover:text-foreground p-1">
                      ⋯
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Draft Widget */}
          <div className="wp-card p-6">
            <h2 className="text-lg font-semibold mb-4">Quick Draft</h2>
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Post title"
                  className="wp-input w-full"
                />
              </div>
              <div>
                <textarea
                  placeholder="What's on your mind?"
                  rows={4}
                  className="wp-input w-full resize-none"
                ></textarea>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <input type="checkbox" id="save-draft" className="rounded" />
                  <label htmlFor="save-draft">Save as draft</label>
                </div>
                <button
                  type="submit"
                  className="wp-button-primary"
                >
                  Save Draft
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Recent Comments Widget */}
        <div className="wp-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Comments</h2>
            <button className="text-sm text-primary hover:underline">
              View All Comments
            </button>
          </div>
          <div className="space-y-4">
            {recentComments.map((comment) => (
              <div
                key={comment.id}
                className="bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-sm">
                      {comment.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-sm">{comment.author}</div>
                      <div className="text-xs text-muted-foreground">
                        on{" "}
                        <span className="text-primary hover:underline cursor-pointer">
                          {comment.post}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        comment.status === "approved"
                          ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                          : "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300"
                      }`}
                    >
                      {comment.status}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {comment.date}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-foreground mb-3">
                  {comment.content}
                </p>
                <div className="flex items-center space-x-3 text-xs">
                  <button className="text-primary hover:underline">
                    Approve
                  </button>
                  <button className="text-primary hover:underline">Reply</button>
                  <button className="text-primary hover:underline">Edit</button>
                  <button className="text-red-600 hover:underline">Spam</button>
                  <button className="text-red-600 hover:underline">Trash</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;

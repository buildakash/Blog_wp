import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import PublicLayout from "../components/PublicLayout";

interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  slug: string;
  publishDate: string;
  featuredImage?: string;
  category: string;
  tags: string[];
  status: "published" | "draft" | "private";
}

interface Author {
  id: number;
  username: string;
  displayName: string;
  email: string;
  bio: string;
  avatar?: string;
  joinDate: string;
  website?: string;
  twitter?: string;
  facebook?: string;
  instagram?: string;
  postCount: number;
}

const AuthorProfile = () => {
  const { slug } = useParams();
  const [activeTab, setActiveTab] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  // Mock author data
  const author: Author = {
    id: 1,
    username: "johndoe",
    displayName: "John Doe",
    email: "john@example.com",
    bio: "Passionate web developer and tech writer. I love creating modern, accessible web applications and sharing knowledge through blog posts and tutorials.",
    joinDate: "2022-03-15",
    website: "https://johndoe.dev",
    twitter: "@johndoe",
    postCount: 42,
  };

  // Mock posts data
  const allPosts: Post[] = [
    {
      id: 1,
      title: "Getting Started with React Hooks",
      excerpt: "Learn the fundamentals of React Hooks and how they can simplify your component logic.",
      content: "React Hooks have revolutionized how we write React components...",
      slug: "getting-started-react-hooks",
      publishDate: "2024-01-15",
      featuredImage: "https://via.placeholder.com/300x200",
      category: "React",
      tags: ["react", "hooks", "javascript"],
      status: "published",
    },
    {
      id: 2,
      title: "Building Responsive Layouts with CSS Grid",
      excerpt: "Master CSS Grid to create complex, responsive layouts with ease.",
      content: "CSS Grid is a powerful layout system that allows...",
      slug: "css-grid-responsive-layouts",
      publishDate: "2024-01-12",
      featuredImage: "https://via.placeholder.com/300x200",
      category: "CSS",
      tags: ["css", "grid", "responsive"],
      status: "published",
    },
    {
      id: 3,
      title: "JavaScript ES2024 Features You Should Know",
      excerpt: "Explore the latest JavaScript features and how they can improve your code.",
      content: "JavaScript continues to evolve with new features...",
      slug: "javascript-es2024-features",
      publishDate: "2024-01-10",
      featuredImage: "https://via.placeholder.com/300x200",
      category: "JavaScript",
      tags: ["javascript", "es2024", "features"],
      status: "published",
    },
    {
      id: 4,
      title: "TypeScript Best Practices for Large Projects",
      excerpt: "Learn how to structure and organize TypeScript code in large-scale applications.",
      content: "When working on large TypeScript projects...",
      slug: "typescript-best-practices",
      publishDate: "2024-01-08",
      category: "TypeScript",
      tags: ["typescript", "best-practices", "architecture"],
      status: "published",
    },
    {
      id: 5,
      title: "Accessibility in Modern Web Development",
      excerpt: "Make your websites accessible to everyone with these essential techniques.",
      content: "Web accessibility is not just a nice-to-have...",
      slug: "accessibility-web-development",
      publishDate: "2024-01-05",
      category: "Accessibility",
      tags: ["accessibility", "a11y", "web-development"],
      status: "published",
    },
    {
      id: 6,
      title: "State Management in React Applications",
      excerpt: "Compare different state management solutions for React apps.",
      content: "State management is a crucial aspect of React applications...",
      slug: "react-state-management",
      publishDate: "2024-01-03",
      category: "React",
      tags: ["react", "state-management", "redux"],
      status: "published",
    },
  ];

  const categories = ["React", "CSS", "JavaScript", "TypeScript", "Accessibility"];

  // Filter posts based on active tab and category
  const filteredPosts = allPosts.filter((post) => {
    if (activeTab === "latest" && selectedCategory === "all") {
      return true; // Show all latest posts
    }
    if (activeTab === "category" && selectedCategory !== "all") {
      return post.category === selectedCategory;
    }
    return true; // "all" tab shows everything
  });

  // Sort posts by date (most recent first)
  const sortedPosts = filteredPosts.sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );

  // Pagination
  const totalPages = Math.ceil(sortedPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = sortedPosts.slice(startIndex, startIndex + postsPerPage);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <PublicLayout>
      <div className="space-y-8">
        {/* Author Header */}
        <div className="wp-card p-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center text-4xl font-bold text-primary">
                {author.displayName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
            </div>

            {/* Author Info */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {author.displayName}
              </h1>
              <p className="text-muted-foreground mb-4">@{author.username}</p>
              
              {author.bio && (
                <p className="text-foreground mb-4 leading-relaxed">{author.bio}</p>
              )}

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <span>📅</span>
                  <span>Joined {formatDate(author.joinDate)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>📝</span>
                  <span>{author.postCount} posts</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                {author.website && (
                  <a
                    href={author.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 text-sm flex items-center gap-1"
                  >
                    🌐 Website
                  </a>
                )}
                {author.twitter && (
                  <a
                    href={`https://twitter.com/${author.twitter.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 text-sm flex items-center gap-1"
                  >
                    🐦 {author.twitter}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="wp-card p-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            {/* Tab Navigation */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setActiveTab("all");
                  setSelectedCategory("all");
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === "all"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                All Posts ({allPosts.length})
              </button>
              <button
                onClick={() => {
                  setActiveTab("latest");
                  setSelectedCategory("all");
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === "latest"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                Latest
              </button>
              <button
                onClick={() => {
                  setActiveTab("category");
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === "category"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                By Category
              </button>
            </div>

            {/* Category Filter */}
            {activeTab === "category" && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Category:</span>
                <select
                  className="wp-input text-sm"
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="all">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category} ({allPosts.filter((p) => p.category === category).length})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Active Filter Display */}
          <div className="mt-4 text-sm text-muted-foreground">
            {activeTab === "all" && "Showing all posts"}
            {activeTab === "latest" && "Showing latest posts"}
            {activeTab === "category" && selectedCategory === "all" && "Showing posts from all categories"}
            {activeTab === "category" && selectedCategory !== "all" && `Showing posts in ${selectedCategory}`}
            {" - "}
            <span className="font-medium">{filteredPosts.length} posts found</span>
          </div>
        </div>

        {/* Posts Grid */}
        {currentPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentPosts.map((post) => (
              <article key={post.id} className="wp-card overflow-hidden hover:shadow-lg transition-shadow">
                {/* Featured Image */}
                {post.featuredImage && (
                  <div className="aspect-video bg-muted">
                    <img
                      src={post.featuredImage}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-6">
                  {/* Category */}
                  <div className="flex items-center gap-2 mb-3">
                    <Link
                      to={`/category/${post.category.toLowerCase()}`}
                      className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full hover:bg-primary/20 transition-colors"
                    >
                      {post.category}
                    </Link>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-semibold mb-3 line-clamp-2">
                    <Link
                      to={`/post/${post.slug}`}
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  {/* Excerpt */}
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <time dateTime={post.publishDate}>
                      {formatDate(post.publishDate)}
                    </time>
                    <div className="flex items-center gap-1">
                      <span>By</span>
                      <Link
                        to={`/author/${author.username}`}
                        className="text-primary hover:underline"
                      >
                        {author.displayName}
                      </Link>
                    </div>
                  </div>

                  {/* Tags */}
                  {post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-3">
                      {post.tags.slice(0, 3).map((tag) => (
                        <Link
                          key={tag}
                          to={`/tag/${tag}`}
                          className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          #{tag}
                        </Link>
                      ))}
                      {post.tags.length > 3 && (
                        <span className="text-xs text-muted-foreground px-2 py-1">
                          +{post.tags.length - 3} more
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="wp-card p-12 text-center">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-xl font-semibold mb-2">No posts found</h2>
            <p className="text-muted-foreground">
              {activeTab === "category" && selectedCategory !== "all"
                ? `No posts found in the ${selectedCategory} category.`
                : "This author hasn't published any posts yet."}
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="wp-button-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-2 text-sm rounded-md transition-colors ${
                    page === currentPage
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="wp-button-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </PublicLayout>
  );
};

export default AuthorProfile;

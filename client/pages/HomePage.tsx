import { Link } from "react-router-dom";
import PublicLayout from "../components/PublicLayout";

const HomePage = () => {
  const featuredPosts = [
    {
      id: 1,
      title: "Getting Started with React Hooks",
      excerpt: "Learn the fundamentals of React Hooks and how they can simplify your component logic.",
      author: "John Doe",
      date: "2024-01-15",
      category: "React",
      slug: "getting-started-react-hooks",
      featuredImage: "https://via.placeholder.com/600x300",
      tags: ["react", "hooks", "javascript"],
    },
    {
      id: 2,
      title: "Building Responsive Layouts with CSS Grid",
      excerpt: "Master CSS Grid to create complex, responsive layouts with ease.",
      author: "Jane Smith",
      date: "2024-01-12",
      category: "CSS",
      slug: "css-grid-responsive-layouts",
      featuredImage: "https://via.placeholder.com/600x300",
      tags: ["css", "grid", "responsive"],
    },
    {
      id: 3,
      title: "JavaScript ES2024 Features You Should Know",
      excerpt: "Explore the latest JavaScript features and how they can improve your code.",
      author: "Bob Wilson",
      date: "2024-01-10",
      category: "JavaScript",
      slug: "javascript-es2024-features",
      featuredImage: "https://via.placeholder.com/600x300",
      tags: ["javascript", "es2024", "features"],
    },
  ];

  const recentPosts = [
    {
      id: 4,
      title: "TypeScript Best Practices for Large Projects",
      excerpt: "Learn how to structure and organize TypeScript code in large-scale applications.",
      author: "Alice Johnson",
      date: "2024-01-08",
      category: "TypeScript",
      slug: "typescript-best-practices",
    },
    {
      id: 5,
      title: "Accessibility in Modern Web Development",
      excerpt: "Make your websites accessible to everyone with these essential techniques.",
      author: "John Doe",
      date: "2024-01-05",
      category: "Accessibility",
      slug: "accessibility-web-development",
    },
    {
      id: 6,
      title: "State Management in React Applications",
      excerpt: "Compare different state management solutions for React apps.",
      author: "Jane Smith",
      date: "2024-01-03",
      category: "React",
      slug: "react-state-management",
    },
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <PublicLayout>
      <div className="space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-4">
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground">
            Welcome to MyWordPress
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover insights, tutorials, and the latest trends in web development,
            design, and technology.
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <Link to="/blog" className="wp-button-primary">
              Explore Blog
            </Link>
            <Link to="/about" className="wp-button-secondary">
              About Us
            </Link>
          </div>
        </section>

        {/* Featured Posts */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">Featured Posts</h2>
            <Link to="/blog" className="text-primary hover:underline">
              View all posts →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <article
                key={post.id}
                className="wp-card overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-video bg-muted">
                  <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Link
                      to={`/category/${post.category.toLowerCase()}`}
                      className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full hover:bg-primary/20 transition-colors"
                    >
                      {post.category}
                    </Link>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">
                    <Link
                      to={`/post/${post.slug}`}
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <Link
                      to={`/author/${post.author.replace(" ", "").toLowerCase()}`}
                      className="text-primary hover:underline"
                    >
                      By {post.author}
                    </Link>
                  </div>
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
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Recent Posts */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">Recent Posts</h2>
            <Link to="/blog" className="text-primary hover:underline">
              View all posts →
            </Link>
          </div>

          <div className="space-y-6">
            {recentPosts.map((post) => (
              <article
                key={post.id}
                className="wp-card p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Link
                        to={`/category/${post.category.toLowerCase()}`}
                        className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full hover:bg-primary/20 transition-colors"
                      >
                        {post.category}
                      </Link>
                      <time
                        dateTime={post.date}
                        className="text-xs text-muted-foreground"
                      >
                        {formatDate(post.date)}
                      </time>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">
                      <Link
                        to={`/post/${post.slug}`}
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <Link
                        to={`/author/${post.author.replace(" ", "").toLowerCase()}`}
                        className="text-primary hover:underline"
                      >
                        By {post.author}
                      </Link>
                      <Link
                        to={`/post/${post.slug}`}
                        className="text-primary hover:underline"
                      >
                        Read more →
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="wp-card p-8 text-center bg-primary/5">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Stay Updated
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Get the latest posts and insights delivered directly to your inbox.
            No spam, just quality content.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="wp-input flex-1"
            />
            <button className="wp-button-primary">Subscribe</button>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
};

export default HomePage;

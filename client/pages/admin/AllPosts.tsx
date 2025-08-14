import { useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";

interface Post {
  id: number;
  title: string;
  author: string;
  category: string;
  tags: string[];
  status: "published" | "draft" | "pending" | "private";
  date: string;
  comments: number;
}

const AllPosts = () => {
  const [selectedPosts, setSelectedPosts] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 20;

  const allPosts: Post[] = [
    {
      id: 1,
      title: "Getting Started with WordPress Development",
      author: "John Doe",
      category: "Technology",
      tags: ["wordpress", "development", "tutorial"],
      status: "published",
      date: "2024-01-15",
      comments: 12,
    },
    {
      id: 2,
      title: "Building Modern Admin Interfaces",
      author: "Jane Smith",
      category: "Design",
      tags: ["ui", "admin", "interface"],
      status: "draft",
      date: "2024-01-14",
      comments: 0,
    },
    {
      id: 3,
      title: "The Future of Web Development",
      author: "Bob Wilson",
      category: "Technology",
      tags: ["web", "future", "trends"],
      status: "pending",
      date: "2024-01-13",
      comments: 8,
    },
    {
      id: 4,
      title: "CSS Grid vs Flexbox Guide",
      author: "Alice Johnson",
      category: "Design",
      tags: ["css", "grid", "flexbox"],
      status: "published",
      date: "2024-01-12",
      comments: 15,
    },
    {
      id: 5,
      title: "Private: Internal Company Updates",
      author: "Admin",
      category: "News",
      tags: ["internal", "updates"],
      status: "private",
      date: "2024-01-11",
      comments: 0,
    },
  ];

  const filteredPosts = allPosts.filter((post) => {
    const matchesSearch = post.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || post.status === statusFilter;
    const matchesCategory =
      categoryFilter === "all" || post.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(
    startIndex,
    startIndex + postsPerPage
  );

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedPosts(currentPosts.map((post) => post.id));
    } else {
      setSelectedPosts([]);
    }
  };

  const handleSelectPost = (postId: number, checked: boolean) => {
    if (checked) {
      setSelectedPosts([...selectedPosts, postId]);
    } else {
      setSelectedPosts(selectedPosts.filter((id) => id !== postId));
    }
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      published: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
      draft: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
      pending: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
      private: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    };
    return badges[status as keyof typeof badges] || badges.draft;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Posts</h1>
          <Link to="/admin/posts/new" className="wp-button-primary">
            Add New Post
          </Link>
        </div>

        {/* Filters and Search */}
        <div className="wp-card p-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              {/* Bulk Actions */}
              <div className="flex items-center gap-2">
                <select className="wp-input text-sm" defaultValue="">
                  <option value="" disabled>
                    Bulk Actions
                  </option>
                  <option value="delete">Move to Trash</option>
                  <option value="draft">Change to Draft</option>
                  <option value="published">Publish</option>
                </select>
                <button
                  className="wp-button-secondary text-sm"
                  disabled={selectedPosts.length === 0}
                >
                  Apply
                </button>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Status:</span>
                <select
                  className="wp-input text-sm"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="pending">Pending Review</option>
                  <option value="private">Private</option>
                </select>
              </div>

              {/* Category Filter */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Category:</span>
                <select
                  className="wp-input text-sm"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  <option value="Technology">Technology</option>
                  <option value="Design">Design</option>
                  <option value="News">News</option>
                </select>
              </div>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2">
              <input
                type="search"
                placeholder="Search posts..."
                className="wp-input text-sm w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="wp-button-secondary text-sm">Search</button>
            </div>
          </div>

          {/* Status Count */}
          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <span>
              All ({allPosts.length}) |{" "}
              <span className="text-primary hover:underline cursor-pointer">
                Published ({allPosts.filter((p) => p.status === "published").length})
              </span>{" "}
              |{" "}
              <span className="text-primary hover:underline cursor-pointer">
                Draft ({allPosts.filter((p) => p.status === "draft").length})
              </span>{" "}
              |{" "}
              <span className="text-primary hover:underline cursor-pointer">
                Pending ({allPosts.filter((p) => p.status === "pending").length})
              </span>
            </span>
          </div>
        </div>

        {/* Posts Table */}
        <div className="wp-card overflow-hidden">
          <table className="wp-table">
            <thead>
              <tr>
                <th className="w-12">
                  <input
                    type="checkbox"
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    checked={
                      selectedPosts.length === currentPosts.length &&
                      currentPosts.length > 0
                    }
                  />
                </th>
                <th className="text-left">Title</th>
                <th className="text-left">Author</th>
                <th className="text-left">Category</th>
                <th className="text-left">Tags</th>
                <th className="text-left">Comments</th>
                <th className="text-left">Date</th>
                <th className="text-left">Status</th>
                <th className="w-20"></th>
              </tr>
            </thead>
            <tbody>
              {currentPosts.map((post) => (
                <tr key={post.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedPosts.includes(post.id)}
                      onChange={(e) =>
                        handleSelectPost(post.id, e.target.checked)
                      }
                    />
                  </td>
                  <td>
                    <div>
                      <Link
                        to={`/admin/posts/${post.id}/edit`}
                        className="font-medium text-foreground hover:text-primary"
                      >
                        {post.title}
                      </Link>
                      <div className="flex items-center gap-2 mt-1">
                        <Link
                          to={`/admin/posts/${post.id}/edit`}
                          className="text-xs text-primary hover:underline"
                        >
                          Edit
                        </Link>
                        <span className="text-xs text-muted-foreground">|</span>
                        <button className="text-xs text-red-600 hover:underline">
                          Quick Edit
                        </button>
                        <span className="text-xs text-muted-foreground">|</span>
                        <button className="text-xs text-red-600 hover:underline">
                          Trash
                        </button>
                        <span className="text-xs text-muted-foreground">|</span>
                        <Link
                          to={`/post/${post.id}`}
                          className="text-xs text-primary hover:underline"
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  </td>
                  <td>
                    <Link
                      to={`/admin/users/${post.author.replace(" ", "").toLowerCase()}`}
                      className="text-primary hover:underline"
                    >
                      {post.author}
                    </Link>
                  </td>
                  <td>
                    <Link
                      to={`/admin/categories/${post.category.toLowerCase()}`}
                      className="text-primary hover:underline"
                    >
                      {post.category}
                    </Link>
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-1">
                      {post.tags.map((tag) => (
                        <Link
                          key={tag}
                          to={`/admin/tags/${tag}`}
                          className="text-xs bg-muted px-2 py-1 rounded text-primary hover:underline"
                        >
                          {tag}
                        </Link>
                      ))}
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="text-muted-foreground">💬</span>
                      <span>{post.comments}</span>
                    </div>
                  </td>
                  <td>
                    <div className="text-sm">
                      <div>{post.date}</div>
                      <div className="text-muted-foreground text-xs">
                        Published
                      </div>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${getStatusBadge(
                        post.status
                      )}`}
                    >
                      {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    <button className="text-muted-foreground hover:text-foreground p-1">
                      ⋯
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Showing {startIndex + 1} to{" "}
              {Math.min(startIndex + postsPerPage, filteredPosts.length)} of{" "}
              {filteredPosts.length} posts
            </div>
            <div className="flex items-center gap-2">
              <button
                className="wp-button-secondary text-sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      className={`px-3 py-1 text-sm rounded ${
                        page === currentPage
                          ? "bg-primary text-primary-foreground"
                          : "text-primary hover:bg-primary/10"
                      }`}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  )
                )}
              </div>
              <button
                className="wp-button-secondary text-sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AllPosts;

import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";

const EditPost = () => {
  const { id } = useParams();
  const isNew = !id || id === "new";

  const [post, setPost] = useState({
    title: "",
    slug: "",
    content: "",
    excerpt: "",
    status: "draft",
    visibility: "public",
    password: "",
    publishDate: "",
    publishTime: "",
    sticky: false,
    allowComments: true,
    allowPings: true,
    categories: [] as string[],
    tags: [] as string[],
    featuredImage: null as File | null,
    customFields: [{ key: "", value: "" }],
  });

  const [newTag, setNewTag] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const categories = [
    { id: 1, name: "Technology", parent: null },
    { id: 2, name: "Design", parent: null },
    { id: 3, name: "Web Development", parent: 1 },
    { id: 4, name: "Mobile Development", parent: 1 },
    { id: 5, name: "UI Design", parent: 2 },
    { id: 6, name: "UX Design", parent: 2 },
  ];

  const handleAddTag = () => {
    if (newTag.trim() && !post.tags.includes(newTag.trim())) {
      setPost({ ...post, tags: [...post.tags, newTag.trim()] });
      setNewTag("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setPost({ ...post, tags: post.tags.filter((tag) => tag !== tagToRemove) });
  };

  const handleCategoryChange = (categoryName: string, checked: boolean) => {
    if (checked) {
      setPost({ ...post, categories: [...post.categories, categoryName] });
    } else {
      setPost({
        ...post,
        categories: post.categories.filter((cat) => cat !== categoryName),
      });
    }
  };

  const addCustomField = () => {
    setPost({
      ...post,
      customFields: [...post.customFields, { key: "", value: "" }],
    });
  };

  const removeCustomField = (index: number) => {
    setPost({
      ...post,
      customFields: post.customFields.filter((_, i) => i !== index),
    });
  };

  const updateCustomField = (
    index: number,
    field: "key" | "value",
    value: string
  ) => {
    const updatedFields = [...post.customFields];
    updatedFields[index][field] = value;
    setPost({ ...post, customFields: updatedFields });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {isNew ? "Add New Post" : "Edit Post"}
            </h1>
            <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
              <Link to="/admin/posts" className="text-primary hover:underline">
                Posts
              </Link>
              <span>/</span>
              <span>{isNew ? "Add New" : "Edit"}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/admin/posts" className="wp-button-secondary">
              Back to Posts
            </Link>
            <button className="wp-button-secondary">Preview</button>
            <button className="wp-button-primary">
              {post.status === "published" ? "Update" : "Publish"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Title and Slug */}
            <div className="wp-card p-6">
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Enter title here"
                    className="text-2xl font-bold bg-transparent border-none outline-none w-full placeholder:text-muted-foreground"
                    value={post.title}
                    onChange={(e) => {
                      setPost({ ...post, title: e.target.value });
                      if (!post.slug) {
                        setPost({
                          ...post,
                          title: e.target.value,
                          slug: e.target.value
                            .toLowerCase()
                            .replace(/\s+/g, "-")
                            .replace(/[^\w-]/g, ""),
                        });
                      }
                    }}
                  />
                </div>
                <div className="text-sm text-muted-foreground">
                  <span>Permalink: </span>
                  <span className="text-primary">
                    https://yoursite.com/
                    <input
                      type="text"
                      className="bg-transparent border-b border-primary outline-none text-primary"
                      value={post.slug}
                      onChange={(e) => setPost({ ...post, slug: e.target.value })}
                    />
                  </span>
                </div>
              </div>
            </div>

            {/* Content Editor */}
            <div className="wp-card p-6">
              <div className="space-y-4">
                <div className="border-b border-border pb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <button className="px-3 py-1 bg-muted text-muted-foreground rounded">
                      Visual
                    </button>
                    <button className="px-3 py-1 text-muted-foreground hover:bg-muted rounded">
                      Text
                    </button>
                  </div>
                </div>

                {/* Toolbar */}
                <div className="flex items-center gap-1 p-2 bg-muted/50 rounded text-sm">
                  <button className="p-2 hover:bg-muted rounded" title="Bold">
                    <strong>B</strong>
                  </button>
                  <button className="p-2 hover:bg-muted rounded" title="Italic">
                    <em>I</em>
                  </button>
                  <button className="p-2 hover:bg-muted rounded" title="Link">
                    🔗
                  </button>
                  <button className="p-2 hover:bg-muted rounded" title="Quote">
                    "
                  </button>
                  <button className="p-2 hover:bg-muted rounded" title="Code">
                    &lt;/&gt;
                  </button>
                  <button className="p-2 hover:bg-muted rounded" title="Image">
                    🖼️
                  </button>
                  <button className="p-2 hover:bg-muted rounded" title="List">
                    •
                  </button>
                  <button className="p-2 hover:bg-muted rounded" title="Ordered List">
                    1.
                  </button>
                </div>

                <textarea
                  placeholder="Start writing your post content..."
                  rows={20}
                  className="wp-input w-full resize-none font-mono text-sm"
                  value={post.content}
                  onChange={(e) => setPost({ ...post, content: e.target.value })}
                />
              </div>
            </div>

            {/* Excerpt */}
            <div className="wp-card p-6">
              <h3 className="text-lg font-semibold mb-4">Excerpt</h3>
              <textarea
                placeholder="Write an excerpt (optional)"
                rows={3}
                className="wp-input w-full resize-none"
                value={post.excerpt}
                onChange={(e) => setPost({ ...post, excerpt: e.target.value })}
              />
              <p className="text-sm text-muted-foreground mt-2">
                Excerpts are optional hand-crafted summaries of your content that
                can be used in your theme.
              </p>
            </div>

            {/* Custom Fields */}
            <div className="wp-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Custom Fields</h3>
                <button
                  onClick={addCustomField}
                  className="wp-button-secondary text-sm"
                >
                  Add New
                </button>
              </div>
              <div className="space-y-3">
                {post.customFields.map((field, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <input
                      type="text"
                      placeholder="Key"
                      className="wp-input flex-1"
                      value={field.key}
                      onChange={(e) =>
                        updateCustomField(index, "key", e.target.value)
                      }
                    />
                    <input
                      type="text"
                      placeholder="Value"
                      className="wp-input flex-1"
                      value={field.value}
                      onChange={(e) =>
                        updateCustomField(index, "value", e.target.value)
                      }
                    />
                    <button
                      onClick={() => removeCustomField(index)}
                      className="text-red-600 hover:text-red-800 p-2"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publish */}
            <div className="wp-card p-6">
              <h3 className="text-lg font-semibold mb-4">Publish</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Status</label>
                  <select
                    className="wp-input w-full"
                    value={post.status}
                    onChange={(e) => setPost({ ...post, status: e.target.value })}
                  >
                    <option value="draft">Draft</option>
                    <option value="pending">Pending Review</option>
                    <option value="published">Published</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Visibility
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="visibility"
                        value="public"
                        checked={post.visibility === "public"}
                        onChange={(e) =>
                          setPost({ ...post, visibility: e.target.value })
                        }
                        className="mr-2"
                      />
                      Public
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="visibility"
                        value="private"
                        checked={post.visibility === "private"}
                        onChange={(e) =>
                          setPost({ ...post, visibility: e.target.value })
                        }
                        className="mr-2"
                      />
                      Private
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="visibility"
                        value="password"
                        checked={post.visibility === "password"}
                        onChange={(e) =>
                          setPost({ ...post, visibility: e.target.value })
                        }
                        className="mr-2"
                      />
                      Password Protected
                    </label>
                    {post.visibility === "password" && (
                      <input
                        type="password"
                        placeholder="Enter password"
                        className="wp-input w-full mt-2"
                        value={post.password}
                        onChange={(e) =>
                          setPost({ ...post, password: e.target.value })
                        }
                      />
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Publish Date
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      className="wp-input flex-1"
                      value={post.publishDate}
                      onChange={(e) =>
                        setPost({ ...post, publishDate: e.target.value })
                      }
                    />
                    <input
                      type="time"
                      className="wp-input flex-1"
                      value={post.publishTime}
                      onChange={(e) =>
                        setPost({ ...post, publishTime: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="sticky"
                    checked={post.sticky}
                    onChange={(e) =>
                      setPost({ ...post, sticky: e.target.checked })
                    }
                    className="mr-2"
                  />
                  <label htmlFor="sticky" className="text-sm">
                    Stick this post to the front page
                  </label>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="wp-card p-6">
              <h3 className="text-lg font-semibold mb-4">Featured Image</h3>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <div className="text-4xl mb-2">🖼️</div>
                <p className="text-sm text-muted-foreground mb-4">
                  Set featured image
                </p>
                <button className="wp-button-primary text-sm">
                  Upload Image
                </button>
              </div>
            </div>

            {/* Categories */}
            <div className="wp-card p-6">
              <h3 className="text-lg font-semibold mb-4">Categories</h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {categories.map((category) => (
                  <label key={category.id} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={post.categories.includes(category.name)}
                      onChange={(e) =>
                        handleCategoryChange(category.name, e.target.checked)
                      }
                      className="mr-2"
                    />
                    <span
                      className={`text-sm ${
                        category.parent ? "ml-4" : ""
                      }`}
                    >
                      {category.name}
                    </span>
                  </label>
                ))}
              </div>
              <div className="mt-4">
                <input
                  type="text"
                  placeholder="Add new category"
                  className="wp-input w-full text-sm"
                />
                <button className="wp-button-secondary text-sm mt-2 w-full">
                  Add New Category
                </button>
              </div>
            </div>

            {/* Tags */}
            <div className="wp-card p-6">
              <h3 className="text-lg font-semibold mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-muted text-muted-foreground px-2 py-1 rounded text-sm flex items-center gap-1"
                  >
                    {tag}
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="text-red-600 hover:text-red-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add new tag"
                  className="wp-input flex-1 text-sm"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleAddTag()}
                />
                <button onClick={handleAddTag} className="wp-button-secondary text-sm">
                  Add
                </button>
              </div>
            </div>

            {/* Discussion */}
            <div className="wp-card p-6">
              <h3 className="text-lg font-semibold mb-4">Discussion</h3>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={post.allowComments}
                    onChange={(e) =>
                      setPost({ ...post, allowComments: e.target.checked })
                    }
                    className="mr-2"
                  />
                  <span className="text-sm">Allow comments</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={post.allowPings}
                    onChange={(e) =>
                      setPost({ ...post, allowPings: e.target.checked })
                    }
                    className="mr-2"
                  />
                  <span className="text-sm">Allow trackbacks and pingbacks</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default EditPost;

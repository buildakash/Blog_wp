import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public Pages
import HomePage from "./pages/HomePage";
import AuthorProfile from "./pages/AuthorProfile";

// Admin Pages
import Dashboard from "./pages/admin/Dashboard";
import AllPosts from "./pages/admin/AllPosts";
import EditPost from "./pages/admin/EditPost";

// Components
import PlaceholderPage from "./components/PlaceholderPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/author/:slug" element={<AuthorProfile />} />
          <Route path="/u/:username" element={<AuthorProfile />} />

          {/* Public Placeholder Routes */}
          <Route
            path="/about"
            element={
              <PlaceholderPage
                title="About Us"
                description="Learn more about our team and mission. This page is ready to be implemented with your content."
              />
            }
          />
          <Route
            path="/blog"
            element={
              <PlaceholderPage
                title="Blog"
                description="Browse all our blog posts with pagination and filtering. Ready for implementation."
              />
            }
          />
          <Route
            path="/contact"
            element={
              <PlaceholderPage
                title="Contact Us"
                description="Get in touch with us. Contact form and information page ready for implementation."
              />
            }
          />
          <Route
            path="/post/:slug"
            element={
              <PlaceholderPage
                title="Blog Post"
                description="Individual blog post page with comments, sharing, and related posts. Ready for implementation."
              />
            }
          />
          <Route
            path="/category/:slug"
            element={
              <PlaceholderPage
                title="Category Archive"
                description="Browse posts by category with filtering and pagination. Ready for implementation."
              />
            }
          />
          <Route
            path="/tag/:slug"
            element={
              <PlaceholderPage
                title="Tag Archive"
                description="Browse posts by tag with filtering and pagination. Ready for implementation."
              />
            }
          />

          {/* Admin Routes */}
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/posts" element={<AllPosts />} />
          <Route path="/admin/posts/new" element={<EditPost />} />
          <Route path="/admin/posts/:id/edit" element={<EditPost />} />

          {/* Admin Placeholder Routes */}
          <Route
            path="/admin/categories"
            element={
              <PlaceholderPage
                title="Categories"
                description="Manage post categories with hierarchy support. Admin interface ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/tags"
            element={
              <PlaceholderPage
                title="Tags"
                description="Manage post tags with bulk operations. Admin interface ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/media"
            element={
              <PlaceholderPage
                title="Media Library"
                description="Upload and manage media files with grid/list views and search. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/pages"
            element={
              <PlaceholderPage
                title="All Pages"
                description="Manage static pages with the same interface as posts. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/pages/new"
            element={
              <PlaceholderPage
                title="Add New Page"
                description="Create new static pages with the same editor as posts. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/comments"
            element={
              <PlaceholderPage
                title="Comments"
                description="Moderate comments with approve/spam/trash actions and bulk operations. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/appearance"
            element={
              <PlaceholderPage
                title="Appearance"
                description="Manage themes and customize site appearance. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/themes"
            element={
              <PlaceholderPage
                title="Themes"
                description="Browse and activate themes with live preview. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/customize"
            element={
              <PlaceholderPage
                title="Customizer"
                description="Live theme customization with site title, colors, and typography options. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/menus"
            element={
              <PlaceholderPage
                title="Menus"
                description="Create and manage navigation menus with drag-and-drop interface. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/widgets"
            element={
              <PlaceholderPage
                title="Widgets"
                description="Manage sidebar widgets and widget areas. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/plugins"
            element={
              <PlaceholderPage
                title="Plugins"
                description="Manage plugins with enable/disable and upload functionality. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/users"
            element={
              <PlaceholderPage
                title="All Users"
                description="Manage users with roles, permissions, and bulk actions. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/users/new"
            element={
              <PlaceholderPage
                title="Add New User"
                description="Create new user accounts with role assignment. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/profile"
            element={
              <PlaceholderPage
                title="Profile"
                description="Edit user profile with personal information and avatar upload. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/tools"
            element={
              <PlaceholderPage
                title="Tools"
                description="Import/export data, site health checks, and database backup tools. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/settings"
            element={
              <PlaceholderPage
                title="General Settings"
                description="Configure site settings including title, tagline, timezone, and more. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/settings/writing"
            element={
              <PlaceholderPage
                title="Writing Settings"
                description="Configure writing and publishing options. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/settings/reading"
            element={
              <PlaceholderPage
                title="Reading Settings"
                description="Configure homepage display and RSS feed settings. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/settings/discussion"
            element={
              <PlaceholderPage
                title="Discussion Settings"
                description="Configure comment and trackback settings. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/settings/media"
            element={
              <PlaceholderPage
                title="Media Settings"
                description="Configure image sizes and upload settings. Ready for implementation."
                layout="admin"
              />
            }
          />
          <Route
            path="/admin/settings/permalinks"
            element={
              <PlaceholderPage
                title="Permalink Settings"
                description="Configure URL structure and custom permalink patterns. Ready for implementation."
                layout="admin"
              />
            }
          />

          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);

import { Link, useLocation } from "react-router-dom";
import { ReactNode } from "react";

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  const location = useLocation();

  const menuItems = [
    {
      title: "Dashboard",
      icon: "📊",
      href: "/admin",
      exact: true,
    },
    {
      title: "Posts",
      icon: "📝",
      href: "/admin/posts",
      submenu: [
        { title: "All Posts", href: "/admin/posts" },
        { title: "Add New", href: "/admin/posts/new" },
        { title: "Categories", href: "/admin/categories" },
        { title: "Tags", href: "/admin/tags" },
      ],
    },
    {
      title: "Media",
      icon: "🖼️",
      href: "/admin/media",
    },
    {
      title: "Pages",
      icon: "📄",
      href: "/admin/pages",
      submenu: [
        { title: "All Pages", href: "/admin/pages" },
        { title: "Add New", href: "/admin/pages/new" },
      ],
    },
    {
      title: "Comments",
      icon: "💬",
      href: "/admin/comments",
    },
    {
      title: "Appearance",
      icon: "🎨",
      href: "/admin/appearance",
      submenu: [
        { title: "Themes", href: "/admin/themes" },
        { title: "Customize", href: "/admin/customize" },
        { title: "Menus", href: "/admin/menus" },
        { title: "Widgets", href: "/admin/widgets" },
      ],
    },
    {
      title: "Plugins",
      icon: "🔌",
      href: "/admin/plugins",
    },
    {
      title: "Users",
      icon: "👥",
      href: "/admin/users",
      submenu: [
        { title: "All Users", href: "/admin/users" },
        { title: "Add New", href: "/admin/users/new" },
        { title: "Profile", href: "/admin/profile" },
      ],
    },
    {
      title: "Tools",
      icon: "🔧",
      href: "/admin/tools",
    },
    {
      title: "Settings",
      icon: "⚙️",
      href: "/admin/settings",
      submenu: [
        { title: "General", href: "/admin/settings" },
        { title: "Writing", href: "/admin/settings/writing" },
        { title: "Reading", href: "/admin/settings/reading" },
        { title: "Discussion", href: "/admin/settings/discussion" },
        { title: "Media", href: "/admin/settings/media" },
        { title: "Permalinks", href: "/admin/settings/permalinks" },
      ],
    },
  ];

  const isActiveRoute = (href: string, exact = false) => {
    if (exact) {
      return location.pathname === href;
    }
    return location.pathname.startsWith(href);
  };

  const hasActiveSubmenu = (submenu?: Array<{ href: string; title: string }>) => {
    return submenu?.some((item) => location.pathname.startsWith(item.href));
  };

  return (
    <div className="wp-admin-layout">
      {/* Admin Bar */}
      <div className="wp-admin-bar h-8 flex items-center justify-between px-4 text-xs">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-sidebar-foreground hover:text-white">
            🏠 Visit Site
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sidebar-foreground">Welcome, Admin</span>
          <button className="text-sidebar-foreground hover:text-white">
            Log Out
          </button>
        </div>
      </div>

      <div className="flex h-[calc(100vh-32px)]">
        {/* Sidebar */}
        <div className="wp-sidebar w-40 overflow-y-auto">
          <div className="p-4">
            <Link
              to="/admin"
              className="block text-lg font-semibold text-sidebar-foreground hover:text-white mb-6"
            >
              WordPress
            </Link>
          </div>

          <nav className="px-0">
            {menuItems.map((item) => {
              const isActive = isActiveRoute(item.href, item.exact);
              const hasActiveSub = hasActiveSubmenu(item.submenu);
              const shouldShowSubmenu = isActive || hasActiveSub;

              return (
                <div key={item.href}>
                  <Link
                    to={item.href}
                    className={`flex items-center px-4 py-2 text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${
                      isActive || hasActiveSub
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground"
                    }`}
                  >
                    <span className="mr-2 text-base">{item.icon}</span>
                    {item.title}
                  </Link>

                  {item.submenu && shouldShowSubmenu && (
                    <div className="bg-sidebar-accent/50">
                      {item.submenu.map((subItem) => {
                        const isSubActive = isActiveRoute(subItem.href);
                        return (
                          <Link
                            key={subItem.href}
                            to={subItem.href}
                            className={`block pl-12 pr-4 py-1.5 text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${
                              isSubActive
                                ? "text-sidebar-primary-foreground bg-sidebar-primary/80"
                                : "text-sidebar-foreground"
                            }`}
                          >
                            {subItem.title}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 wp-content-area overflow-auto">
          <div className="p-6">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;

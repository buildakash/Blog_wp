import { ReactNode } from "react";
import AdminLayout from "./AdminLayout";
import PublicLayout from "./PublicLayout";

interface PlaceholderPageProps {
  title: string;
  description: string;
  layout?: "admin" | "public";
  children?: ReactNode;
}

const PlaceholderPage = ({
  title,
  description,
  layout = "public",
  children,
}: PlaceholderPageProps) => {
  const LayoutComponent = layout === "admin" ? AdminLayout : PublicLayout;

  return (
    <LayoutComponent>
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6">
        <div className="text-6xl mb-4">🚧</div>
        <h1 className="text-3xl font-bold text-foreground">{title}</h1>
        <p className="text-muted-foreground max-w-2xl">{description}</p>
        <div className="wp-card p-6 max-w-md">
          <h3 className="text-lg font-semibold mb-3">Want this page?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            This page is ready to be built! Continue the conversation to have me implement this specific page with all its features.
          </p>
          <div className="text-xs text-muted-foreground">
            <strong>Page:</strong> {title}<br />
            <strong>Layout:</strong> {layout === "admin" ? "Admin Panel" : "Public Theme"}
          </div>
        </div>
        {children}
      </div>
    </LayoutComponent>
  );
};

export default PlaceholderPage;

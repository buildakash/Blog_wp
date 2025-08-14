import React, { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { Link } from "react-router-dom";

// Button Components
interface WPButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  children: ReactNode;
}

export const WPButton: React.FC<WPButtonProps> = ({
  variant = "primary",
  size = "md",
  isLoading = false,
  children,
  className = "",
  disabled,
  ...props
}) => {
  const baseClasses = "inline-flex items-center justify-center font-medium rounded-sm transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "bg-secondary text-secondary-foreground border border-border hover:bg-secondary/80",
    danger: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
    ghost: "hover:bg-muted hover:text-muted-foreground",
  };
  
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <span className="mr-2 animate-spin">⟳</span>}
      {children}
    </button>
  );
};

// Input Components
interface WPInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  help?: string;
}

export const WPInput: React.FC<WPInputProps> = ({
  label,
  error,
  help,
  className = "",
  id,
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`wp-input ${error ? "border-destructive" : ""} ${className}`}
        {...props}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
      {help && <p className="text-sm text-muted-foreground">{help}</p>}
    </div>
  );
};

// Textarea Component
interface WPTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  help?: string;
}

export const WPTextarea: React.FC<WPTextareaProps> = ({
  label,
  error,
  help,
  className = "",
  id,
  ...props
}) => {
  const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={textareaId} className="block text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={`wp-input resize-none ${error ? "border-destructive" : ""} ${className}`}
        {...props}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
      {help && <p className="text-sm text-muted-foreground">{help}</p>}
    </div>
  );
};

// Select Component
interface WPSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  help?: string;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
}

export const WPSelect: React.FC<WPSelectProps> = ({
  label,
  error,
  help,
  options,
  className = "",
  id,
  ...props
}) => {
  const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`wp-input ${error ? "border-destructive" : ""} ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="text-sm text-destructive">{error}</p>}
      {help && <p className="text-sm text-muted-foreground">{help}</p>}
    </div>
  );
};

// Checkbox Component
interface WPCheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
}

export const WPCheckbox: React.FC<WPCheckboxProps> = ({
  label,
  description,
  className = "",
  id,
  ...props
}) => {
  const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="flex items-start space-x-3">
      <input
        id={checkboxId}
        type="checkbox"
        className={`mt-1 rounded border-border text-primary focus:ring-primary ${className}`}
        {...props}
      />
      <div>
        <label htmlFor={checkboxId} className="text-sm font-medium text-foreground cursor-pointer">
          {label}
        </label>
        {description && (
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        )}
      </div>
    </div>
  );
};

// Toggle/Switch Component
interface WPToggleProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
}

export const WPToggle: React.FC<WPToggleProps> = ({
  label,
  description,
  className = "",
  id,
  checked,
  ...props
}) => {
  const toggleId = id || `toggle-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="flex items-center justify-between">
      <div>
        <label htmlFor={toggleId} className="text-sm font-medium text-foreground cursor-pointer">
          {label}
        </label>
        {description && (
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        )}
      </div>
      <div className="relative">
        <input
          id={toggleId}
          type="checkbox"
          checked={checked}
          className="sr-only"
          {...props}
        />
        <div
          className={`block w-10 h-6 rounded-full cursor-pointer transition-colors ${
            checked ? "bg-primary" : "bg-muted"
          }`}
          onClick={() => {
            const event = { target: { checked: !checked } } as any;
            props.onChange?.(event);
          }}
        >
          <div
            className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform ${
              checked ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </div>
      </div>
    </div>
  );
};

// Card Component
interface WPCardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  actions?: ReactNode;
}

export const WPCard: React.FC<WPCardProps> = ({
  children,
  className = "",
  title,
  actions,
}) => {
  return (
    <div className={`wp-card ${className}`}>
      {(title || actions) && (
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          {title && <h3 className="text-lg font-semibold text-foreground">{title}</h3>}
          {actions && <div className="flex items-center space-x-2">{actions}</div>}
        </div>
      )}
      <div className={title || actions ? "p-6" : ""}>{children}</div>
    </div>
  );
};

// Table Components
interface WPTableProps {
  children: ReactNode;
  className?: string;
}

export const WPTable: React.FC<WPTableProps> = ({ children, className = "" }) => {
  return (
    <div className="overflow-x-auto">
      <table className={`wp-table ${className}`}>{children}</table>
    </div>
  );
};

interface WPTableHeaderProps {
  children: ReactNode;
  sortable?: boolean;
  onSort?: () => void;
  sortDirection?: "asc" | "desc";
}

export const WPTableHeader: React.FC<WPTableHeaderProps> = ({
  children,
  sortable = false,
  onSort,
  sortDirection,
}) => {
  return (
    <th
      className={`wp-table-header ${sortable ? "cursor-pointer hover:bg-muted/70" : ""}`}
      onClick={sortable ? onSort : undefined}
    >
      <div className="flex items-center space-x-2">
        <span>{children}</span>
        {sortable && (
          <span className="text-muted-foreground">
            {sortDirection === "asc" ? "↑" : sortDirection === "desc" ? "↓" : "↕"}
          </span>
        )}
      </div>
    </th>
  );
};

// Breadcrumb Component
interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface WPBreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const WPBreadcrumb: React.FC<WPBreadcrumbProps> = ({
  items,
  className = "",
}) => {
  return (
    <nav className={`flex items-center space-x-2 text-sm text-muted-foreground ${className}`}>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && <span>/</span>}
          {item.href ? (
            <Link to={item.href} className="text-primary hover:underline">
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

// Tabs Component
interface WPTabsProps {
  tabs: Array<{ id: string; label: string; content: ReactNode }>;
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
}

export const WPTabs: React.FC<WPTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
  className = "",
}) => {
  return (
    <div className={className}>
      <div className="border-b border-border">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-6">
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  );
};

// Status Badge Component
interface WPStatusBadgeProps {
  status: "published" | "draft" | "pending" | "private" | "approved" | "spam" | "trash";
  className?: string;
}

export const WPStatusBadge: React.FC<WPStatusBadgeProps> = ({
  status,
  className = "",
}) => {
  const variants = {
    published: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    approved: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    draft: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
    pending: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    private: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    spam: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    trash: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[status]} ${className}`}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// Loading Spinner Component
interface WPSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const WPSpinner: React.FC<WPSpinnerProps> = ({
  size = "md",
  className = "",
}) => {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };

  return (
    <div
      className={`animate-spin rounded-full border-2 border-muted border-t-primary ${sizes[size]} ${className}`}
    />
  );
};

// Pagination Component
interface WPPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const WPPagination: React.FC<WPPaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className = "",
}) => {
  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  return (
    <div className={`flex items-center justify-center space-x-2 ${className}`}>
      <WPButton
        variant="secondary"
        size="sm"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </WPButton>

      {getVisiblePages().map((page, index) => (
        <React.Fragment key={index}>
          {page === "..." ? (
            <span className="px-3 py-2 text-muted-foreground">...</span>
          ) : (
            <button
              onClick={() => onPageChange(page as number)}
              className={`px-3 py-2 text-sm rounded-md transition-colors ${
                currentPage === page
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {page}
            </button>
          )}
        </React.Fragment>
      ))}

      <WPButton
        variant="secondary"
        size="sm"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </WPButton>
    </div>
  );
};

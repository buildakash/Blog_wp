/* /admin/assets/js/admin.js */

(function() {
  'use strict';
  
  // Initialize admin functionality
  document.addEventListener('DOMContentLoaded', function() {
    initSidebar();
    initTinyMCE();
    initSlugEditor();
    initTagInput();
    initCategoryTree();
    initMediaModal();
    initTableSorting();
    initBulkActions();
    initUploadArea();
    initToasts();
  });
  
  // Sidebar toggle for mobile
  function initSidebar() {
    const sidebar = document.querySelector('.wp-admin-sidebar');
    const toggleBtn = document.getElementById('wp-menu-toggle');
    
    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener('click', function() {
        sidebar.classList.toggle('open');
      });
      
      // Close sidebar when clicking outside on mobile
      document.addEventListener('click', function(e) {
        if (window.innerWidth <= 782 && !sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
          sidebar.classList.remove('open');
        }
      });
    }
  }
  
  // TinyMCE initialization
  function initTinyMCE() {
    if (typeof tinymce !== 'undefined') {
      // Post content editor
      const postContentEditor = document.getElementById('post-content');
      if (postContentEditor) {
        tinymce.init({
          selector: '#post-content',
          height: 420,
          menubar: false,
          plugins: 'link lists',
          toolbar: 'undo redo | formatselect | bold italic link | alignleft aligncenter alignright | bullist numlist | blockquote | removeformat',
          content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
          setup: function(editor) {
            editor.on('change', function() {
              editor.save();
            });
          }
        });
      }
      
      // Page content editor (same config)
      const pageContentEditor = document.getElementById('page-content');
      if (pageContentEditor) {
        tinymce.init({
          selector: '#page-content',
          height: 420,
          menubar: false,
          plugins: 'link lists',
          toolbar: 'undo redo | formatselect | bold italic link | alignleft aligncenter alignright | bullist numlist | blockquote | removeformat',
          content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
          setup: function(editor) {
            editor.on('change', function() {
              editor.save();
            });
          }
        });
      }
      
      // Text/Visual tabs
      const visualTabs = document.querySelectorAll('.editor-tabs button');
      visualTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
          const isVisual = this.textContent === 'Visual';
          const editorId = this.getAttribute('data-editor');
          
          // Update tab active state
          this.parentNode.querySelectorAll('button').forEach(function(t) {
            t.classList.remove('active');
          });
          this.classList.add('active');
          
          // Show/hide editor
          if (isVisual) {
            tinymce.get(editorId).show();
          } else {
            tinymce.get(editorId).hide();
          }
        });
      });
    }
  }
  
  // Slug editor functionality
  function initSlugEditor() {
    const titleInput = document.getElementById('post-title');
    const slugDisplay = document.getElementById('slug-display');
    const slugInput = document.getElementById('post-slug');
    const slugEdit = document.getElementById('slug-edit');
    const slugSave = document.getElementById('slug-save');
    const slugCancel = document.getElementById('slug-cancel');
    
    if (titleInput && slugDisplay && slugInput) {
      let isSlugLocked = false;
      
      // Auto-generate slug from title
      titleInput.addEventListener('input', function() {
        if (!isSlugLocked && !slugInput.value) {
          const slug = generateSlug(this.value);
          slugInput.value = slug;
          slugDisplay.textContent = slug || 'auto-draft';
        }
      });
      
      // Edit slug
      if (slugEdit) {
        slugEdit.addEventListener('click', function() {
          slugDisplay.style.display = 'none';
          slugInput.style.display = 'inline';
          slugSave.style.display = 'inline';
          slugCancel.style.display = 'inline';
          this.style.display = 'none';
          slugInput.focus();
          slugInput.select();
        });
      }
      
      // Save slug
      if (slugSave) {
        slugSave.addEventListener('click', function() {
          const newSlug = generateSlug(slugInput.value);
          slugInput.value = newSlug;
          slugDisplay.textContent = newSlug || 'auto-draft';
          cancelSlugEdit();
          isSlugLocked = true;
        });
      }
      
      // Cancel slug edit
      if (slugCancel) {
        slugCancel.addEventListener('click', cancelSlugEdit);
      }
      
      function cancelSlugEdit() {
        slugDisplay.style.display = 'inline';
        slugInput.style.display = 'none';
        slugSave.style.display = 'none';
        slugCancel.style.display = 'none';
        slugEdit.style.display = 'inline';
      }
    }
  }
  
  // Generate URL-friendly slug
  function generateSlug(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }
  
  // Tag input functionality
  function initTagInput() {
    const tagInputs = document.querySelectorAll('.wp-tag-input');
    
    tagInputs.forEach(function(container) {
      const input = container.querySelector('input');
      const hiddenInput = container.querySelector('input[type="hidden"]');
      
      if (input) {
        input.addEventListener('keydown', function(e) {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            addTag(this.value.trim(), container);
            this.value = '';
          } else if (e.key === 'Backspace' && this.value === '') {
            const tags = container.querySelectorAll('.wp-tag');
            if (tags.length > 0) {
              removeTag(tags[tags.length - 1], container);
            }
          }
        });
        
        input.addEventListener('blur', function() {
          if (this.value.trim()) {
            addTag(this.value.trim(), container);
            this.value = '';
          }
        });
      }
    });
    
    function addTag(text, container) {
      if (!text) return;
      
      const tag = document.createElement('span');
      tag.className = 'wp-tag';
      tag.innerHTML = text + '<span class="remove">×</span>';
      
      const removeBtn = tag.querySelector('.remove');
      removeBtn.addEventListener('click', function() {
        removeTag(tag, container);
      });
      
      const input = container.querySelector('input[type="text"]');
      container.insertBefore(tag, input);
      
      updateHiddenInput(container);
    }
    
    function removeTag(tag, container) {
      tag.remove();
      updateHiddenInput(container);
    }
    
    function updateHiddenInput(container) {
      const tags = container.querySelectorAll('.wp-tag');
      const values = Array.from(tags).map(function(tag) {
        return tag.textContent.replace('×', '').trim();
      });
      
      const hiddenInput = container.querySelector('input[type="hidden"]');
      if (hiddenInput) {
        hiddenInput.value = values.join(',');
      }
    }
  }
  
  // Category tree functionality
  function initCategoryTree() {
    const trees = document.querySelectorAll('.wp-category-tree');
    
    trees.forEach(function(tree) {
      // Handle expand/collapse
      const toggles = tree.querySelectorAll('.category-toggle');
      toggles.forEach(function(toggle) {
        toggle.addEventListener('click', function() {
          const children = this.parentNode.querySelector('.children');
          if (children) {
            children.style.display = children.style.display === 'none' ? 'block' : 'none';
            this.textContent = this.textContent === '+' ? '-' : '+';
          }
        });
      });
      
      // Handle checkbox selection
      const checkboxes = tree.querySelectorAll('input[type="checkbox"]');
      checkboxes.forEach(function(checkbox) {
        checkbox.addEventListener('change', function() {
          updateCategorySelection();
        });
      });
    });
    
    function updateCategorySelection() {
      // Update hidden input with selected categories
      const selectedCategories = [];
      const checkboxes = document.querySelectorAll('.wp-category-tree input[type="checkbox"]:checked');
      
      checkboxes.forEach(function(checkbox) {
        selectedCategories.push(checkbox.value);
      });
      
      const hiddenInput = document.getElementById('selected-categories');
      if (hiddenInput) {
        hiddenInput.value = selectedCategories.join(',');
      }
    }
  }
  
  // Media modal functionality
  function initMediaModal() {
    const mediaModal = document.getElementById('media-modal');
    const openButtons = document.querySelectorAll('[data-action="open-media-modal"]');
    const closeButtons = document.querySelectorAll('[data-action="close-media-modal"]');
    
    openButtons.forEach(function(button) {
      button.addEventListener('click', function() {
        if (mediaModal) {
          mediaModal.style.display = 'flex';
          loadMediaLibrary();
        }
      });
    });
    
    closeButtons.forEach(function(button) {
      button.addEventListener('click', function() {
        if (mediaModal) {
          mediaModal.style.display = 'none';
        }
      });
    });
    
    // Close modal when clicking overlay
    if (mediaModal) {
      mediaModal.addEventListener('click', function(e) {
        if (e.target === this) {
          this.style.display = 'none';
        }
      });
    }
    
    // Media item selection
    document.addEventListener('click', function(e) {
      if (e.target.closest('.wp-media-item')) {
        const item = e.target.closest('.wp-media-item');
        const items = document.querySelectorAll('.wp-media-item');
        
        items.forEach(function(i) {
          i.classList.remove('selected');
        });
        
        item.classList.add('selected');
      }
    });
    
    // Select media button
    const selectButton = document.getElementById('select-media');
    if (selectButton) {
      selectButton.addEventListener('click', function() {
        const selected = document.querySelector('.wp-media-item.selected');
        if (selected) {
          const img = selected.querySelector('img');
          const filename = selected.querySelector('.filename').textContent;
          
          // Update featured image display
          const featuredImage = document.getElementById('featured-image-display');
          if (featuredImage && img) {
            featuredImage.innerHTML = '<img src="' + img.src + '" alt="' + filename + '">';
          }
          
          mediaModal.style.display = 'none';
        }
      });
    }
  }
  
  // Load media library (placeholder)
  function loadMediaLibrary() {
    // This would typically load media from server
    console.log('Loading media library...');
  }
  
  // Table sorting functionality
  function initTableSorting() {
    const sortableHeaders = document.querySelectorAll('.wp-list-table th.sortable');
    
    sortableHeaders.forEach(function(header) {
      header.addEventListener('click', function() {
        const table = this.closest('.wp-list-table');
        const tbody = table.querySelector('tbody');
        const rows = Array.from(tbody.querySelectorAll('tr'));
        const columnIndex = Array.from(this.parentNode.children).indexOf(this);
        const isAscending = this.classList.contains('asc');
        
        // Clear all sort indicators
        sortableHeaders.forEach(function(h) {
          h.classList.remove('asc', 'desc');
        });
        
        // Add sort indicator
        this.classList.add(isAscending ? 'desc' : 'asc');
        
        // Sort rows
        rows.sort(function(a, b) {
          const aValue = a.children[columnIndex].textContent.trim();
          const bValue = b.children[columnIndex].textContent.trim();
          
          if (isAscending) {
            return bValue.localeCompare(aValue);
          } else {
            return aValue.localeCompare(bValue);
          }
        });
        
        // Reorder rows
        rows.forEach(function(row) {
          tbody.appendChild(row);
        });
      });
    });
  }
  
  // Bulk actions functionality
  function initBulkActions() {
    const selectAllCheckbox = document.getElementById('select-all');
    const itemCheckboxes = document.querySelectorAll('.wp-list-table input[type="checkbox"]:not(#select-all)');
    const bulkActionSelect = document.getElementById('bulk-action');
    const applyButton = document.getElementById('apply-bulk-action');
    
    // Select all functionality
    if (selectAllCheckbox) {
      selectAllCheckbox.addEventListener('change', function() {
        itemCheckboxes.forEach(function(checkbox) {
          checkbox.checked = this.checked;
        }, this);
        updateBulkActionButton();
      });
    }
    
    // Individual checkbox handling
    itemCheckboxes.forEach(function(checkbox) {
      checkbox.addEventListener('change', function() {
        const checkedCount = Array.from(itemCheckboxes).filter(function(cb) {
          return cb.checked;
        }).length;
        
        if (selectAllCheckbox) {
          selectAllCheckbox.checked = checkedCount === itemCheckboxes.length;
          selectAllCheckbox.indeterminate = checkedCount > 0 && checkedCount < itemCheckboxes.length;
        }
        
        updateBulkActionButton();
      });
    });
    
    // Apply bulk action
    if (applyButton) {
      applyButton.addEventListener('click', function() {
        const selectedItems = Array.from(itemCheckboxes).filter(function(cb) {
          return cb.checked;
        });
        
        const action = bulkActionSelect.value;
        
        if (selectedItems.length === 0) {
          showToast('Please select items to perform bulk action.', 'warning');
          return;
        }
        
        if (!action) {
          showToast('Please select a bulk action.', 'warning');
          return;
        }
        
        // Perform bulk action (placeholder)
        showToast('Bulk action "' + action + '" applied to ' + selectedItems.length + ' items.', 'success');
      });
    }
    
    function updateBulkActionButton() {
      const checkedCount = Array.from(itemCheckboxes).filter(function(cb) {
        return cb.checked;
      }).length;
      
      if (applyButton) {
        applyButton.disabled = checkedCount === 0;
      }
    }
  }
  
  // Upload area functionality
  function initUploadArea() {
    const uploadAreas = document.querySelectorAll('.wp-upload-area');
    
    uploadAreas.forEach(function(area) {
      const fileInput = area.querySelector('input[type="file"]');
      
      // Drag and drop
      area.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.classList.add('dragover');
      });
      
      area.addEventListener('dragleave', function(e) {
        e.preventDefault();
        this.classList.remove('dragover');
      });
      
      area.addEventListener('drop', function(e) {
        e.preventDefault();
        this.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        handleFiles(files);
      });
      
      // Click to select files
      area.addEventListener('click', function() {
        if (fileInput) {
          fileInput.click();
        }
      });
      
      // File input change
      if (fileInput) {
        fileInput.addEventListener('change', function() {
          handleFiles(this.files);
        });
      }
    });
    
    function handleFiles(files) {
      Array.from(files).forEach(function(file) {
        if (file.type.startsWith('image/')) {
          uploadFile(file);
        } else {
          showToast('Only image files are allowed.', 'error');
        }
      });
    }
    
    function uploadFile(file) {
      // Create progress indicator
      const progressContainer = document.createElement('div');
      progressContainer.className = 'upload-progress';
      progressContainer.innerHTML = 
        '<div class="filename">' + file.name + '</div>' +
        '<div class="progress-bar">' +
          '<div class="progress-fill" style="width: 0%"></div>' +
        '</div>';
      
      const uploadArea = document.querySelector('.wp-upload-area');
      uploadArea.appendChild(progressContainer);
      
      // Simulate upload progress
      let progress = 0;
      const progressFill = progressContainer.querySelector('.progress-fill');
      
      const interval = setInterval(function() {
        progress += Math.random() * 15;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          
          setTimeout(function() {
            progressContainer.remove();
            showToast('File uploaded successfully: ' + file.name, 'success');
          }, 500);
        }
        
        progressFill.style.width = progress + '%';
      }, 200);
    }
  }
  
  // Toast notifications
  function initToasts() {
    // Create toast container if it doesn't exist
    if (!document.getElementById('toast-container')) {
      const container = document.createElement('div');
      container.id = 'toast-container';
      container.style.cssText = `
        position: fixed;
        top: 50px;
        right: 20px;
        z-index: 100000;
        max-width: 400px;
      `;
      document.body.appendChild(container);
    }
  }
  
  // Show toast notification
  function showToast(message, type) {
    type = type || 'info';
    
    const toast = document.createElement('div');
    toast.className = 'wp-toast wp-toast-' + type;
    toast.style.cssText = `
      background: var(--wp-admin-content-panel-bg);
      border: 1px solid var(--wp-admin-border);
      border-left: 4px solid ${getToastColor(type)};
      padding: 16px;
      margin-bottom: 10px;
      border-radius: 0;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      animation: slideInRight 0.3s ease-out;
      position: relative;
      max-width: 100%;
      word-wrap: break-word;
    `;
    
    toast.innerHTML = 
      '<div style="font-weight: 600; margin-bottom: 4px; color: ' + getToastColor(type) + ';">' + 
        getToastTitle(type) + 
      '</div>' +
      '<div style="color: var(--wp-admin-text); font-size: 14px;">' + message + '</div>' +
      '<button style="position: absolute; top: 8px; right: 8px; background: none; border: none; font-size: 18px; cursor: pointer; line-height: 1; color: var(--wp-admin-text-light);">×</button>';
    
    const closeBtn = toast.querySelector('button');
    closeBtn.addEventListener('click', function() {
      removeToast(toast);
    });
    
    const container = document.getElementById('toast-container');
    container.appendChild(toast);
    
    // Auto-remove after 5 seconds
    setTimeout(function() {
      removeToast(toast);
    }, 5000);
  }
  
  function removeToast(toast) {
    toast.style.animation = 'slideOutRight 0.3s ease-in forwards';
    setTimeout(function() {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }
  
  function getToastColor(type) {
    const colors = {
      success: 'var(--wp-admin-success)',
      warning: 'var(--wp-admin-warning)',
      error: 'var(--wp-admin-error)',
      info: 'var(--wp-admin-primary)'
    };
    return colors[type] || colors.info;
  }
  
  function getToastTitle(type) {
    const titles = {
      success: 'Success',
      warning: 'Warning',
      error: 'Error',
      info: 'Info'
    };
    return titles[type] || titles.info;
  }
  
  // Add CSS animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOutRight {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
    
    .upload-progress {
      margin: 10px 0;
      padding: 10px;
      background: var(--wp-admin-content-panel-bg);
      border: 1px solid var(--wp-admin-border);
    }
    
    .upload-progress .filename {
      font-size: 12px;
      margin-bottom: 5px;
      color: var(--wp-admin-text);
    }
    
    .progress-bar {
      width: 100%;
      height: 6px;
      background: var(--wp-admin-border);
      border-radius: 3px;
      overflow: hidden;
    }
    
    .progress-fill {
      height: 100%;
      background: var(--wp-admin-primary);
      transition: width 0.2s ease;
    }
  `;
  document.head.appendChild(style);
  
  // Export functions for global use
  window.WPAdmin = {
    showToast: showToast,
    generateSlug: generateSlug
  };
  
})();

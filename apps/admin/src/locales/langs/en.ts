import en from '@easy/ui/locales/en.js'

export default {
  ...en,
  'system': {
    'title': 'Easy Admin',
    'watermark': 'Easy Admin',
  },
  'settings': {
    'system': {
      'title': 'System',
      'children': {
        'mode': {
          'title': 'Mode',
          'options': {
            'light': {
              'title': 'Light',
              'icon': 'light',
            },
            'dark': {
              'title': 'Dark',
              'icon': 'dark',
            },
            'auto': {
              'title': 'Auto',
              'icon': 'mode-auto',
            },
          },
        },
        'layout': {
          'options': {
            'vertical': 'Vertical',
            'vertical-mix': 'Vertical Mix',
            'horizontal': 'Horizontal',
            'horizontal-mix': 'Horizontal Mix',
          },
        },
        'size': {
          'title': 'Size',
          'options': {
            'large': 'Large',
            'default': 'Default',
            'small': 'Small',
          },
        },
        'language': {
          'title': 'Language',
          'placeholder': 'Select Language',
          'options': {
            'en': 'English',
            'zh-CN': '简体中文',
          },
        },
        'timezone': {
          'title': 'Timezone',
          'placeholder': 'Select Timezone',
          'options': {
            'Asia/Shanghai': 'Asia/Shanghai',
          },
        },
        'page-animate-type': {
          'title': 'Page Transition',
          'placeholder': 'Select Transition',
          'options': {
            'fade': 'Fade',
            'fade-zoom': 'Fade Zoom',
            'slide-right': 'Slide Right',
            'slide-up': 'Slide Up',
            'slide-down': 'Slide Down',
            'flip': 'Flip',
            'none': 'None',
          },
        },
        'dynamic-title': {
          'title': 'Dynamic Title',
        },
        'watermark': {
          'title': 'Watermark',
        },
        'copyright': {
          'title': 'Copyright',
        },
        'gray': {
          'title': 'Gray Mode',
        },
        'color-weak': {
          'title': 'Color Weak Mode',
        },
      }
    },
    'header': {
      'title': 'Header',
      'children': {
        'height': {
          'title': 'Header Height',
        },
        'fixed': {
          'title': 'Fixed Header',
          'tip': 'When enabled, the navbar and tabs bar will be fixed to the top',
        },
        'show-breadcrumb': {
          'title': 'Show Breadcrumb',
        },
        'show-breadcrumb-icon': {
          'title': 'Show Breadcrumb Icon',
        },
      }
    },
    'nav-toolbar': {
      'title': 'Toolbar',
      'children': {
        'global-search': {
          'title': 'Global Search',
          'icon': 'search',
        },
        'fullscreen': {
          'title': 'Fullscreen',
          'icon': 'fullscreen',
        },
        'data-screen': {
          'title': 'Data Screen',
          'icon': 'screen',
        },
        'notification': {
          'title': 'Notification',
          'icon': 'remind',
        },
        'lock-screen': {
          'title': 'Lock Screen',
          'icon': 'lock',
        },
        'lang-select': {
          'title': 'Language Switch',
          'icon': 'translate',
        },
        'timezone-select': {
          'title': 'Timezone Switch',
          'icon': 'earth',
        },
        'mode-switch': {
          'title': 'Mode Switch',
          'icon': 'light',
        },
      }
    },
    'tabs': {
      'title': 'Tabs',
      'children': {
        'show': {
          'title': 'Show Tabs',
        },
        'show-icon': {
          'title': 'Show Tab Icons',
        },
        'height': {
          'title': 'Tabs Height',
        },
        'style': {
          'title': 'Tabs Style',
          'placeholder': 'Select Tab Style',
          'options': {
            'card': 'Card Style',
            'button': 'Button Style',
            'line': 'Line Style',
            'chrome': 'Chrome Style',
          },
        },
        'draggable': {
          'title': 'Draggable Tabs',
        },
        'close-by-middle': {
          'title': 'Enable Middle Click Close',
        },
      }
    },
    'sidebar': {
      'title': 'Sidebar',
      'children': {
        'width': {
          'title': 'Sidebar Width',
        },
        'item-height': {
          'title': 'Menu Item Height',
        },
        'style': {
          'title': 'Menu Item Style',
          'placeholder': '',
          'options': {
            'card': 'Card Style',
          },
        },
        'dark': {
          'title': 'Dark Sidebar',
          'tip': 'Only available in Light mode',
        },
        'follow-main-bg': {
          'title': 'Follow Main Background',
          'tip': 'Only available in double-column sidebar mode',
        },
        'resizable': {
          'title': 'Resizable',
        },
        'show-toolbar': {
          'title': 'Sidebar Toolbar',
        },
        'unique-opened': {
          'title': 'Accordion Mode',
          'tip': 'Only one submenu can be expanded at a time in accordion mode',
        },
      }
    },
    'theme': {
      'title': 'Theme',
      'children': {
        'primary': {
          'title': 'Primary Color',
        },
        'success': {
          'title': 'Success Color',
        },
        'info': {
          'title': 'Info Color',
        },
        'warning': {
          'title': 'Warning Color',
        },
        'danger': {
          'title': 'Danger Color',
        },
      }
    }
  }
}

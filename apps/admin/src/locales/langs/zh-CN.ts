import zhCN from '@easy/ui/locales/zh-CN.js'

export default {
  ...zhCN,
  'system': {
    'title': 'Easy Admin',
    'watermark': 'Easy Admin',
  },
  'settings': {
    'system': {
      'title': '系统',
      'children': {
        'mode': {
          'title': '模式',
          'options': {
            'light': {
              'title': '白天',
              'icon': 'light',
            },
            'dark': {
              'title': '黑夜',
              'icon': 'dark',
            },
            'auto': {
              'title': '自动',
              'icon': 'mode-auto',
            },
          },
        },
        'layout': {
          'options': {
            'vertical': '左侧菜单模式',
            'vertical-mix': '左侧菜单混合模式',
            'horizontal': '顶部菜单模式',
            'horizontal-mix': '顶部菜单混合模式',
          },
        },
        'size': {
          'title': '尺寸',
          'options': {
            'large': '大',
            'default': '默认',
            'small': '小',
          },
        },
        'language': {
          'title': '语言',
          'placeholder': '选择语言',
          'options': {
            'en': 'English',
            'zh-CN': '简体中文',
          },
        },
        'timezone': {
          'title': '时区',
          'placeholder': '选择时区',
          'options': {
            'Asia/Shanghai': 'Asia/Shanghai',
          },
        },
        'page-animate-type': {
          'title': '页面切换动画',
          'placeholder': '选择切换动画',
          'options': {
            'fade': '淡入淡出',
            'fade-zoom': '缩放淡入',
            'slide-right': '向右滑动',
            'slide-up': '向上滑动',
            'slide-down': '向下滑动',
            'flip': '翻页',
            'none': '无',
          },
        },
        'dynamic-title': {
          'title': '开启动态标题',
        },
        'watermark': {
          'title': '开启水印',
        },
        'copyright': {
          'title': '版权信息',
        },
        'gray': {
          'title': '灰色模式',
        },
        'color-weak': {
          'title': '色弱模式',
        },
      }
    },
    'header': {
      'title': '顶栏',
      'children': {
        'height': {
          'title': '头部高度',
        },
        'fixed': {
          'title': '固定头部',
          'tip': '开启后，顶栏和标签栏将固定在顶部',
        },
        'show-breadcrumb': {
          'title': '显示面包屑',
        },
        'show-breadcrumb-icon': {
          'title': '显示面包屑图标',
        },
      }
    },
    'nav-toolbar': {
      'title': '工具栏',
      'children': {
        'global-search': {
          'title': '搜索',
          'icon': 'search',
        },
        'fullscreen': {
          'title': '全屏',
          'icon': 'fullscreen',
        },
        'data-screen': {
          'title': '数据大屏',
          'icon': 'screen',
        },
        'notification': {
          'title': '通知',
          'icon': 'remind',
        },
        'lock-screen': {
          'title': '锁屏',
          'icon': 'lock',
        },
        'lang-select': {
          'title': '语言切换',
          'icon': 'translate',
        },
        'timezone-select': {
          'title': '时区切换',
          'icon': 'earth',
        },
        'mode-switch': {
          'title': '模式切换',
          'icon': 'light'
        },
      }
    },
    'tabs': {
      'title': '标签栏',
      'children': {
        'show': {
          'title': '显示标签栏',
        },
        'show-icon': {
          'title': '显示标签栏图标',
        },
        'height': {
          'title': '标签栏高度',
        },
        'style': {
          'title': '标签栏风格',
          'placeholder': '请选择标签风格',
          'options': {
            'card': '卡片风格',
            'button': '按钮风格',
            'line': '线条风格',
            'chrome': '谷歌风格',
          },
        },
        'draggable': {
          'title': '开启标签拖拽',
        },
        'close-by-middle': {
          'title': '开启鼠标中键关闭',
        },
      }
    },
    'sidebar': {
      'title': '侧边栏',
      'children': {
        'width': {
          'title': '侧边栏宽度',
        },
        'item-height': {
          'title': '菜单项高度',
        },
        'style': {
          'title': '菜单项风格',
          'placeholder': '',
          'options': {
            'card': '卡片风格',
          },
        },
        'dark': {
          'title': '深色侧边栏',
          'tip': '仅在白天模式生效',
        },
        'follow-main-bg': {
          'title': '子栏背景跟随主栏',
          'tip': '仅在双列侧边栏模式生效',
        },
        'resizable': {
          'title': '是否可调整宽度',
        },
        'show-toolbar': {
          'title': '侧边工具栏',
        },
        'unique-opened': {
          'title': '手风琴模式',
          'tip': '手风琴模式下，只允许一个子菜单展开',
        },
      }
    },
    'theme': {
      'title': '主题',
      'children': {
        'primary': {
          'title': '主题色',
        },
        'success': {
          'title': '成功色',
        },
        'info': {
          'title': '消息色',
        },
        'warning': {
          'title': '警告色',
        },
        'danger': {
          'title': '危险色',
        },
      }
    }
  }
}

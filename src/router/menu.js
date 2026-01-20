export const rawMenuModel = [
    {
        label: 'Principale',
        items: [
            { label: 'Home', icon: 'pi pi-fw pi-home', to: '/' },
        ],
    },
    {
        label: 'Legacy Pages',
        icon: 'pi pi-fw pi-archive',
        items: [
            {
                label: 'Pages',
                items: [
                    { label: 'Form Layout', icon: 'pi pi-fw pi-id-card', to: '/uikit/formlayout' },
                    { label: 'Input', icon: 'pi pi-fw pi-check-square', to: '/uikit/input' },
                    { label: 'Button', icon: 'pi pi-fw pi-mobile', to: '/uikit/button', class: 'rotated-icon' },
                    { label: 'Table', icon: 'pi pi-fw pi-table', to: '/uikit/table' },
                    { label: 'List', icon: 'pi pi-fw pi-list', to: '/uikit/list' },
                    { label: 'Tree', icon: 'pi pi-fw pi-share-alt', to: '/uikit/tree' },
                    { label: 'Panel', icon: 'pi pi-fw pi-tablet', to: '/uikit/panel' },
                    { label: 'Overlay', icon: 'pi pi-fw pi-clone', to: '/uikit/overlay' },
                    { label: 'Media', icon: 'pi pi-fw pi-image', to: '/uikit/media' },
                    { label: 'Menu', icon: 'pi pi-fw pi-bars', to: '/uikit/menu' },
                    { label: 'Message', icon: 'pi pi-fw pi-comment', to: '/uikit/message' },
                    { label: 'File', icon: 'pi pi-fw pi-file', to: '/uikit/file' },
                    { label: 'Chart', icon: 'pi pi-fw pi-chart-bar', to: '/uikit/charts' },
                    { label: 'Timeline', icon: 'pi pi-fw pi-calendar', to: '/uikit/timeline' },
                    { label: 'Misc', icon: 'pi pi-fw pi-circle', to: '/uikit/misc' },
                    { label: 'Error', icon: 'pi pi-fw pi-times-circle', to: '/auth/error' },
                    { label: 'Access Denied', icon: 'pi pi-fw pi-lock', to: '/auth/access' },
                    { label: 'Crud', icon: 'pi pi-fw pi-pencil', to: '/pages/crud' },
                    { label: 'Not Found', icon: 'pi pi-fw pi-exclamation-circle', to: '/pages/notfound' },
                    { label: 'Empty', icon: 'pi pi-fw pi-circle-off', to: '/pages/empty' },
                    { label: 'Documentation', icon: 'pi pi-fw pi-book', to: '/documentation' }
                ]
            }
        ]
    }
];
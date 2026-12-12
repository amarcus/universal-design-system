const uds_component = 'uds-tag';

const icons = Object.keys(lucide).map(name => {
    const value = name
        .replace(/Icon$/, '')
        .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
        .toLowerCase();

    return {
        value,
        label: value
    };
});

const uds_schema = [
    {
        title: 'Theme',
        fields: [
            {
                id: 'theme',
                type: 'radio-group',
                options: [
                    { value: 'light', label: 'Light' },
                    { value: 'dark', label: 'Dark' },
                    { value: 'auto', label: 'Auto', checked: true }
                ]
            }
        ]
    },
    {
        title: 'Matrix elements',
        fields: [
            {
                id: 'component-style',
                type: 'checkbox-group',
                label: 'Style (variant)',
                options: [
                    { value: 'fill', label: 'Fill', checked: true },
                    { value: 'outline', label: 'Outline', checked: true }
                ]
            },
            {
                id: 'component-type',
                type: 'checkbox-group',
                label: 'Type',
                options: [
                    { value: 'primary', label: 'Primary', checked: true },
                    { value: 'secondary', label: 'Secondary', checked: true }
                ]
            },
            {
                id: 'component-size',
                type: 'checkbox-group',
                label: 'Size',
                options: [
                    { value: 'small', label: 'Small', checked: true },
                    { value: 'medium', label: 'Medium', checked: true },
                    { value: 'large', label: 'Large', checked: true }
                ]
            }
        ]
    },
    {
        title: 'Component parts',
        fields: [
            {
                id: 'component-title',
                type: 'checkbox',
                label: 'Title',
                checked: true
            },
            {
                id: 'component-title-value',
                type: 'text',
                value: 'Title:',
                visibleIf: 'component-title'
            },
            {
                id: 'component-left-icon',
                type: 'checkbox',
                label: 'Left icon',
                checked: true
            },
            {
                id: 'lefticon',
                type: 'select',
                options: icons,
                value: 'tag',
                visibleIf: 'component-left-icon'
            },
            {
                id: 'component-label-value',
                type: 'text',
                label: 'Label',
                value: 'Label'
            },
            {
                id: 'component-removable',
                type: 'checkbox',
                label: 'Remove button',
                checked: true
            }
        ]
    },
    {
        title: 'Component options',
        fields: [
            {
                id: 'component-disabled',
                type: 'checkbox',
                label: 'Disabled'
            },
            {
                id: 'component-interactive',
                type: 'checkbox',
                label: 'Interactive'
            }
        ]
    }
];

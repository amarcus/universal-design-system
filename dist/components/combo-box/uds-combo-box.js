const comboBoxSheet = new CSSStyleSheet();
let comboBoxStylesPromise = false;

let comboBoxTemplate = null;
let comboBoxTemplatePromise = false;

function ensureComboBoxStyles() {
    if (comboBoxStylesPromise) return comboBoxStylesPromise;

    comboBoxStylesPromise = (async () => {
        const cssUrl = new URL('./uds-combo-box.css?v=' + window.__DEV_BUILD__, import.meta.url);
        const response = await fetch(cssUrl);
        const css = await response.text();
        await comboBoxSheet.replace(css);
    })();

    return comboBoxStylesPromise;
}

function ensureComboBoxTemplate() {
    if (comboBoxTemplatePromise) return comboBoxTemplatePromise;

    comboBoxTemplatePromise = (async () => {
        const htmlUrl = new URL('./uds-combo-box.html?v=' + window.__DEV_BUILD__, import.meta.url);
        const response = await fetch(htmlUrl);
        const templateText = await response.text();

        comboBoxTemplate = document.createElement('template');
        comboBoxTemplate.innerHTML = templateText;
    })();

    return comboBoxTemplatePromise;
}

class UdsComboBox extends HTMLElement {
    _container = null;
    _input = null;
    _icon = null;
    _iconSlot = null;
    _button = null;
    _buttonSlot = null;
    _counter = null;
    _suffix = null;
    _description = null;
    _dropdown = null;
    _dropdownSlot = null;

    static get observedAttributes() {
        return ['type', 'variant', 'size', 'placeholder', 'disabled', 'readonly', 'counter', 'description', 'name', 'required', 'value', 'multiple'];
    }

    constructor() {
        super();

        this._onClick = this._onClick.bind(this);
        this._onInput = this._onInput.bind(this);
        this._onKeyDown = this._onKeyDown.bind(this);
        this._onFocusOut = this._onFocusOut.bind(this);
        this._onMouseDown = this._onMouseDown.bind(this);
        this._onTagsChange = this._onTagsChange.bind(this);
        this._onSlotChange = this._onSlotChange.bind(this);

        this.attachShadow({ mode: 'open' });

        this.ready = new Promise(resolve => {
            this._resolveReady = resolve;
        });
    }

    async connectedCallback() {
        this._initDefaults();
        await this._render();

        this.constructor.observedAttributes.forEach(prop => {
            this._upgradeProperty(prop);
        });

        this.addEventListener('click', this._onClick);
        this.addEventListener('mousedown', this._onMouseDown);

        this._input.addEventListener('input', this._onInput);
        this._input.addEventListener('keydown', this._onKeyDown);
        this._input.addEventListener('focusout', this._onFocusOut);

        this._iconSlot.addEventListener('slotchange', this._onSlotChange);
        this._buttonSlot.addEventListener('slotchange', this._onSlotChange);
    }

    disconnectedCallback() {
        this.removeEventListener('click', this._onClick);
        this.removeEventListener('mousedown', this._onMouseDown);
        
        this._tags?.removeEventListener('change', this._onTagsChange);

        this._input.removeEventListener('input', this._onInput);
        this._input.removeEventListener('keydown', this._onKeyDown);
        this._input.removeEventListener('focusout', this._onFocusOut);

        this._iconSlot.removeEventListener('slotchange', this._onSlotChange);
        this._buttonSlot.removeEventListener('slotchange', this._onSlotChange);
    }

    async attributeChangedCallback(name) {
        if (name === 'multiple' && this._input) {
            await this._switchMode();
        }

        this._updateState();
    }

    _upgradeProperty(prop) {
        if (this.hasOwnProperty(prop)) {
            const value = this[prop];
            delete this[prop];
            this[prop] = value;
        }
    }

    _initDefaults() {
        if (!this.hasAttribute('type')) this.type = 'secondary';
        if (!this.hasAttribute('variant')) this.variant = 'fill';
        if (!this.hasAttribute('size')) this.size = 'medium';
    }

    async _render() {
        if (!this.shadowRoot || this._input) return;

        await Promise.all([
            ensureComboBoxStyles(),
            ensureComboBoxTemplate()
        ]);

        this.shadowRoot.adoptedStyleSheets = [comboBoxSheet];
        this.shadowRoot.appendChild(comboBoxTemplate.content.cloneNode(true));

        this._container = this.shadowRoot.querySelector('.combo-box-container');
        this._input = this.shadowRoot.querySelector('.input');
        this._icon = this.shadowRoot.querySelector('.icon');
        this._iconSlot = this.shadowRoot.querySelector('slot[name="icon"]');
        this._button = this.shadowRoot.querySelector('.button');
        this._buttonSlot = this.shadowRoot.querySelector('slot[name="button"]');
        this._counter = this.shadowRoot.querySelector('.counter');
        this._suffix = this.shadowRoot.querySelector('.suffix');
        this._description = this.shadowRoot.querySelector('.description');
        this._dropdown = this.shadowRoot.querySelector('.dropdown');
        this._dropdownSlot = this.shadowRoot.querySelector('slot[name="dropdown"]');

        if (this.multiple) {
            await this._initTags();
        }

        this._updateState();
        this._resolveReady();
    }

    _updateState() {
        if (!this._input) return;

        this._container.classList.remove('combo-box--fill', 'combo-box--outline', 'combo-box--ghost', 'combo-box--text');
        this._container.classList.add(`combo-box--${this.variant}`);

        this._container.classList.remove('combo-box--primary', 'combo-box--secondary', 'combo-box--danger');
        this._container.classList.add(`combo-box--${this.type}`);

        this._container.classList.remove('combo-box--small', 'combo-box--medium', 'combo-box--large');
        this._container.classList.add(`combo-box--${this.size}`);

        this._input.disabled = this.disabled;

        this._input.readOnly = this.readonly;
        this._container.classList.toggle('combo-box--readonly', this.readonly);

        this._container.classList.toggle('combo-box--tags', this.multiple);

        if (this.multiple) {
            this._updateTags();
        }

        const hasTags = this.multiple && this._tags?.tags.length > 0;

        if (hasTags) {
            this._input.placeholder = '';
        } else {
            this._input.placeholder = this.placeholder ?? '';
        }

        const hasIcon = this._iconSlot.assignedElements({ flatten: true }).length > 0;
        this._icon.style.display = hasIcon ? '' : 'none';

        const hasButton = this._buttonSlot.assignedElements({ flatten: true }).length > 0;
        this._button.style.display = hasButton ? '' : 'none';

        const counter = this.getAttribute('counter');
        this._counter.textContent = counter ?? '';
        this._counter.style.display = counter === null ? 'none' : '';

        const hasSuffix = hasButton || counter !== null || !this.readonly;
        this._suffix.style.display = hasSuffix ? '' : 'none';

        const description = this.getAttribute('description');
        this._description.textContent = description ?? '';
        this._description.style.display = description === null ? 'none' : '';

        this._input.name = this.getAttribute('name') ?? '';
        this._input.required = this.hasAttribute('required');

        this._list.value = this.value;
        this._syncInputFromValue();
    }

    async _switchMode() {
        if (this.multiple) {
            await this._initTags();
            return;
        }

        const firstValue = this._tags?.tags[0]?.value;

        this._tags?.removeEventListener('change', this._onTagsChange);
        this._tags?.remove();
        this._list.multiple = false;

        if (firstValue) {
            this.value = firstValue;
        } else {
            this.removeAttribute('value');
        }
    }

    async _initTags() {
        if (!this._tags) {
            const tags = document.createElement('uds-tags');
            tags.slot = 'tags';
            this.prepend(tags);
        }

        await customElements.whenDefined('uds-tag');
        await customElements.whenDefined('uds-tags');
        await this._tags.ready;

        this._list.multiple = true;
        this._tags.addEventListener('change', this._onTagsChange);

        if (this._tags.tags.length > 0) {
            this.value = this._tags.value;
        }
    }

    _updateTags() {
        if (!this._tags) return;

        this._syncTagsFromValue();

        this._tags.size = this.size;
        this._tags.disabled = this.disabled;

        this._tags.tags.forEach(tag => {
            tag.removable = !this.disabled && !this.readonly;
        });
    }

    _syncTagsFromValue() {
        if (!this.hasAttribute('value') || this.value === this._tags.value) return;

        this._tags.tags.forEach(tag => tag.remove());

        const values = this.value.split(',').map(value => value.trim()).filter(value => value !== '');

        values.forEach(value => {
            const item = this._findListItemByValue(value);
            this._appendTag(value, item?.label ?? value);
        });
    }

    _syncValueFromTags() {
        if (this.value === this._tags.value) return;

        this.value = this._tags.value;
        this._dispatchChange();
    }

    _syncInputFromValue() {
        if (this.multiple) return;

        const selectedItem = this._selectedListItem;

        if (selectedItem) {
            this._input.value = selectedItem.label;
        } else if (this.hasAttribute('custom-value')) {
            this._input.value = this.value ?? '';
        } else {
            this._input.value = '';
        }
    }

    _syncValueFromInput() {
        const currentValue = this.value ?? '';

        if (currentValue === this._input.value) return;

        this.value = this._input.value;
        this._dispatchChange();
    }

    _appendTag(value, label) {
        if (this._hasTag(value)) return;

        const tag = document.createElement('uds-tag');
        tag.value = value;
        tag.textContent = label;
        this._tags.append(tag);
    }

    _hasTag(value) {
        return this._tags.tags.some(tag => tag.value === value);
    }

    _toggleTag(item) {
        const value = item.getAttribute('value');
        const tag = this._tags.tags.find(existingTag => existingTag.value === value);

        if (tag) {
            tag.remove();
        } else {
            this._appendTag(value, item.label);
        }

        this._input.value = '';
        this._filter('');
        this._syncValueFromTags();
    }

    _addTagFromText(text) {
        const value = text.trim();

        if (!value) return false;

        const item = this._findListItemByLabel(value);

        if (item) {
            this._appendTag(item.getAttribute('value'), item.label);
            return true;
        }

        if (this.hasAttribute('custom-value')) {
            this._appendTag(value, value);
            return true;
        }

        return false;
    }

    _createTagFromInput() {
        const isAdded = this._addTagFromText(this._input.value);

        if (isAdded) {
            this._input.value = '';
            this._filter('');
            this._syncValueFromTags();
        }
    }

    _splitInputIntoTags() {
        const parts = this._input.value.split(',');
        const lastPart = parts.pop();

        parts.forEach(part => this._addTagFromText(part));

        this._input.value = lastPart;
        this._syncValueFromTags();
    }

    _removeLastTag() {
        const lastTag = this._tags.tags.at(-1);

        if (!lastTag) return;

        lastTag.remove();
        this._syncValueFromTags();
    }

    _findListItemByValue(value) {
        return this._listItems.find(item => item.getAttribute('value') === value);
    }

    _findListItemByLabel(label) {
        const query = label.toLowerCase();

        return this._listItems.find(item => item.label.toLowerCase() === query);
    }

    _open() {
        if (this.disabled || this.readonly) return;

        this.toggleAttribute('open', this._visibleListItems.length > 0);
    }

    _close() {
        this.removeAttribute('open');
        this._highlight(null);
    }

    _highlight(item) {
        this._listItems.forEach(listItem => {
            listItem.active = listItem === item;
        });
    }

    _moveHighlight(step) {
        const items = this._visibleListItems;
        const index = items.indexOf(this._highlightedListItem);
        const nextIndex = (index + step + items.length) % items.length;

        this._highlight(items[nextIndex]);
    }

    _filter(text) {
        const query = text.toLowerCase();

        this._listItems.forEach(item => {
            const isMatch = item.label.toLowerCase().includes(query);
            item.style.display = isMatch ? '' : 'none';
        });
    }

    _select(item) {
        if (this.multiple) {
            this._toggleTag(item);
            return;
        }

        this.value = item.getAttribute('value');
        this._filter('');
        this._close();
        this._dispatchChange();
    }

    _clear() {
        if (this.multiple) {
            this.value = '';
        } else {
            this.removeAttribute('value');
        }

        this._filter('');
        this._dispatchChange();
    }

    _dispatchChange() {
        this.dispatchEvent(new CustomEvent('change', {
            bubbles: true,
            composed: true,
            detail: { value: this.value, item: this._selectedListItem }
        }));
    }

    _onClick(event) {
        const path = event.composedPath();
        const isDropdownClick = path.includes(this._dropdown);

        if (isDropdownClick) {
            const item = path.find(element => element.tagName?.toLowerCase() === 'uds-list-item');

            if (item) {
                this._select(item);
            }

            return;
        }

        const isChevronClick = path.some(element => element.classList?.contains('chevron'));

        this._input.focus();

        if (isChevronClick && this.open) {
            this._close();
        } else {
            this._open();
        }
    }

    _onInput() {
        const canSplit = this.multiple && this.hasAttribute('custom-value') && this._input.value.includes(',');

        if (canSplit) {
            this._splitInputIntoTags();
        }

        this._filter(this._input.value);
        this._highlight(null);
        this._open();
    }

    _onKeyDown(event) {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();

            if (!this.open) {
                this._open();
                return;
            }

            const step = event.key === 'ArrowDown' ? 1 : -1;
            this._moveHighlight(step);
        }

        if (event.key === 'Enter' && this._highlightedListItem) {
            event.preventDefault();
            this._select(this._highlightedListItem);
        } else if (event.key === 'Enter' && this.multiple) {
            event.preventDefault();
            this._createTagFromInput();
        }

        const isTextEmpty = !this._input.value;

        if (event.key === 'Backspace' && this.multiple && isTextEmpty) {
            this._removeLastTag();
        }

        if (event.key === 'Escape') {
            if (this.open) {
                this._close();
            } else {
                this._clear();
            }
        }
    }

    _onFocusOut() {
        this._close();
        this._filter('');

        if (this.multiple) {
            this._createTagFromInput();
            this._input.value = '';
            return;
        }

        if (this.hasAttribute('custom-value')) {
            this._syncValueFromInput();
            return;
        }

        this._syncInputFromValue();
    }

    _onTagsChange(event) {
        event.stopPropagation();
        this._syncValueFromTags();
        this._input.focus();
    }

    _onSlotChange() {
        this._updateState();
    }

    _onMouseDown(event) {
        const isTextField = event.composedPath().some(element => element.tagName?.toLowerCase() === 'input');

        if (!isTextField) {
            event.preventDefault();
        }
    }

    get _tags() {
        return this.querySelector(':scope > uds-tags');
    }

    get _list() {
        return this._dropdownSlot.assignedElements()[0];
    }

    get _listItems() {
        return [...this._list.querySelectorAll('uds-list-item')];
    }

    get _visibleListItems() {
        return this._listItems.filter(item => item.style.display !== 'none');
    }

    get _selectedListItem() {
        return this._findListItemByValue(this.value);
    }

    get _highlightedListItem() {
        return this._listItems.find(item => item.active);
    }

    get type() {
        return this.getAttribute('type');
    }

    set type(value) {
        this.setAttribute('type', value);
    }

    get variant() {
        return this.getAttribute('variant');
    }

    set variant(value) {
        this.setAttribute('variant', value);
    }

    get size() {
        return this.getAttribute('size');
    }

    set size(value) {
        this.setAttribute('size', value);
    }

    get value() {
        return this.getAttribute('value');
    }

    set value(value) {
        this.setAttribute('value', value);
    }

    get multiple() {
        return this.hasAttribute('multiple');
    }

    set multiple(value) {
        this.toggleAttribute('multiple', !!value);
    }

    get open() {
        return this.hasAttribute('open');
    }

    get placeholder() {
        return this.getAttribute('placeholder');
    }

    set placeholder(value) {
        this.setAttribute('placeholder', value);
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(value) {
        this.toggleAttribute('disabled', !!value);
    }

    get readonly() {
        return this.hasAttribute('readonly');
    }

    set readonly(value) {
        this.toggleAttribute('readonly', !!value);
    }
}

customElements.define('uds-combo-box', UdsComboBox);

export default UdsComboBox;

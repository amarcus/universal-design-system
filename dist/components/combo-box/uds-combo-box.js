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
    _input = null;
    _dropdown = null;
    _dropdownSlot = null;

    static get observedAttributes() {
        return ['type', 'variant', 'size', 'placeholder', 'disabled', 'readonly', 'counter', 'description', 'name', 'required', 'value'];
    }

    constructor() {
        super();

        this._onClick = this._onClick.bind(this);
        this._onInput = this._onInput.bind(this);
        this._onKeyDown = this._onKeyDown.bind(this);
        this._onFocusOut = this._onFocusOut.bind(this);
        this._onMouseDown = this._onMouseDown.bind(this);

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
    }

    disconnectedCallback() {
        this.removeEventListener('click', this._onClick);
        this.removeEventListener('mousedown', this._onMouseDown);
        
        this._input.removeEventListener('input', this._onInput);
        this._input.removeEventListener('keydown', this._onKeyDown);
        this._input.removeEventListener('focusout', this._onFocusOut);
    }

    attributeChangedCallback() {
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
        if (!this.hasAttribute('variant')) this.variant = 'filled';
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

        this._input = this.shadowRoot.querySelector('.input');
        this._dropdown = this.shadowRoot.querySelector('.dropdown');
        this._dropdownSlot = this.shadowRoot.querySelector('slot[name="dropdown"]');

        await customElements.whenDefined('uds-input');
        await this._input.ready;

        this._updateState();
        this._resolveReady();
    }

    _updateState() {
        if (!this._input) return;

        this.constructor.observedAttributes.forEach(name => {
            if (name === 'value') return;

            const value = this.getAttribute(name);

            if (value === null) {
                this._input.removeAttribute(name);
            } else {
                this._input.setAttribute(name, value);
            }
        });

        this._list.value = this.value;
        this._showValue();
    }

    _showValue() {
        const selectedItem = this._selectedItem;

        if (selectedItem) {
            this._input.value = selectedItem.label;
        } else if (this.hasAttribute('custom-value')) {
            this._input.value = this.value ?? '';
        } else {
            this._input.value = '';
        }
    }

    _open() {
        if (this.disabled || this.readonly) return;

        this.toggleAttribute('open', this._visibleItems.length > 0);
    }

    _close() {
        this.removeAttribute('open');
        this._highlight(null);
    }

    _highlight(item) {
        this._items.forEach(listItem => {
            listItem.active = listItem === item;
        });
    }

    _moveHighlight(step) {
        const items = this._visibleItems;
        const index = items.indexOf(this._highlightedItem);
        const nextIndex = (index + step + items.length) % items.length;

        this._highlight(items[nextIndex]);
    }

    _filter(text) {
        const query = text.toLowerCase();

        this._items.forEach(item => {
            const isMatch = item.label.toLowerCase().includes(query);
            item.style.display = isMatch ? '' : 'none';
        });
    }

    _select(item) {
        this.value = item.getAttribute('value');
        this._filter('');
        this._close();
        this._dispatchChange();
    }

    _clear() {
        this.removeAttribute('value');
        this._filter('');
        this._dispatchChange();
    }

    _dispatchChange() {
        this.dispatchEvent(new CustomEvent('change', {
            bubbles: true,
            composed: true,
            detail: { value: this.value, item: this._selectedItem }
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

        if (event.key === 'Enter' && this._highlightedItem) {
            event.preventDefault();
            this._select(this._highlightedItem);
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

        if (this.hasAttribute('custom-value')) {
            this.value = this._input.value;
            this._dispatchChange();
            return;
        }

        this._showValue();
    }

    _onMouseDown(event) {
        const isTextField = event.composedPath().some(element => element.tagName?.toLowerCase() === 'input');

        if (!isTextField) {
            event.preventDefault();
        }
    }

    get _list() {
        return this._dropdownSlot.assignedElements()[0];
    }

    get _items() {
        return [...this._list.querySelectorAll('uds-list-item')];
    }

    get _visibleItems() {
        return this._items.filter(item => item.style.display !== 'none');
    }

    get _selectedItem() {
        return this._items.find(item => item.getAttribute('value') === this.value);
    }

    get _highlightedItem() {
        return this._items.find(item => item.active);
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

const tagSheet = new CSSStyleSheet();
let tagStylesPromise = false;

let tagTemplate = null;
let tagTemplatePromise = false;

function ensureTagStyles() {
    if (tagStylesPromise) return tagStylesPromise;

    tagStylesPromise = (async () => {
        const cssUrl = new URL('./uds-tag.css?v=' + window.__DEV_BUILD__, import.meta.url);
        const response = await fetch(cssUrl);
        const css = await response.text();
        await tagSheet.replace(css);
    })();

    return tagStylesPromise;
}

function ensureTagTemplate() {
    if (tagTemplatePromise) return tagTemplatePromise;

    tagTemplatePromise = (async () => {
        const htmlUrl = new URL('./uds-tag.html?v=' + window.__DEV_BUILD__, import.meta.url);
        const response = await fetch(htmlUrl);
        const templateText = await response.text();

        tagTemplate = document.createElement('template');
        tagTemplate.innerHTML = templateText;
    })();

    return tagTemplatePromise;
}

class UdsTag extends HTMLElement {
    _tag = null;
    _title = null;
    _icon = null;
    _remove = null;
    _titleSlot = null;
    _iconSlot = null;

    static get observedAttributes() {
        return ['type', 'variant', 'size', 'disabled', 'removable', 'interactive'];
    }

    constructor() {
        super();

        this._onClick = this._onClick.bind(this);
        this._onRemoveClick = this._onRemoveClick.bind(this);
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
        this._remove.addEventListener('click', this._onRemoveClick);
        this._titleSlot.addEventListener('slotchange', this._onSlotChange);
        this._iconSlot.addEventListener('slotchange', this._onSlotChange);
    }

    disconnectedCallback() {
        this.removeEventListener('click', this._onClick);
        this._remove.removeEventListener('click', this._onRemoveClick);
        this._titleSlot.removeEventListener('slotchange', this._onSlotChange);
        this._iconSlot.removeEventListener('slotchange', this._onSlotChange);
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
        if (!this.hasAttribute('type')) this.type = 'primary';
        if (!this.hasAttribute('variant')) this.variant = 'fill';
        if (!this.hasAttribute('size')) this.size = 'small';
    }

    async _render() {
        if (!this.shadowRoot || this._tag) return;

        await Promise.all([
            ensureTagStyles(),
            ensureTagTemplate()
        ]);

        this.shadowRoot.adoptedStyleSheets = [tagSheet];
        this.shadowRoot.appendChild(tagTemplate.content.cloneNode(true));

        this._tag = this.shadowRoot.querySelector('.tag');
        this._title = this.shadowRoot.querySelector('.title');
        this._icon = this.shadowRoot.querySelector('.icon');
        this._remove = this.shadowRoot.querySelector('.remove');
        this._titleSlot = this.shadowRoot.querySelector('slot[name="title"]');
        this._iconSlot = this.shadowRoot.querySelector('slot[name="icon"]');

        this._updateState();
        this._resolveReady();
    }

    _updateState() {
        if (!this._tag) return;

        this._tag.classList.remove('tag--fill', 'tag--outline');
        this._tag.classList.add(`tag--${this.variant}`);

        this._tag.classList.remove('tag--primary', 'tag--secondary');
        this._tag.classList.add(`tag--${this.type}`);

        this._tag.classList.remove('tag--small', 'tag--medium', 'tag--large');
        this._tag.classList.add(`tag--${this.size}`);

        this._tag.classList.toggle('tag--interactive', this.interactive && !this.disabled);
        this._tag.classList.toggle('tag--disabled', this.disabled);

        const hasTitle = this._titleSlot.assignedElements({ flatten: true }).length > 0;
        this._title.style.display = hasTitle ? '' : 'none';

        const hasIcon = this._iconSlot.assignedElements({ flatten: true }).length > 0;
        this._icon.style.display = hasIcon ? '' : 'none';

        this._remove.style.display = this.removable ? '' : 'none';
        this._remove.disabled = this.disabled;
    }

    _onSlotChange() {
        this._updateState();
    }

    _onClick(event) {
        if (!this.interactive || this.disabled) return;

        this.dispatchEvent(new CustomEvent('uds-click', {
            bubbles: true,
            composed: true,
            detail: { originalEvent: event }
        }));
    }

    _onRemoveClick(event) {
        event.stopPropagation();

        this.dispatchEvent(new CustomEvent('remove', {
            bubbles: true,
            composed: true,
            detail: { value: this.value }
        }));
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

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(value) {
        this.toggleAttribute('disabled', !!value);
    }

    get removable() {
        return this.hasAttribute('removable');
    }

    set removable(value) {
        this.toggleAttribute('removable', !!value);
    }

    get interactive() {
        return this.hasAttribute('interactive');
    }

    set interactive(value) {
        this.toggleAttribute('interactive', !!value);
    }

    get value() {
        return this.getAttribute('value') ?? this.label;
    }

    set value(value) {
        this.setAttribute('value', value);
    }

    get label() {
        return [...this.childNodes]
            .filter(node => node.nodeType === Node.TEXT_NODE)
            .map(node => node.textContent)
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    set label(value) {
        [...this.childNodes]
            .filter(node => node.nodeType === Node.TEXT_NODE)
            .forEach(node => node.remove());

        this.append(value);
    }
}

customElements.define('uds-tag', UdsTag);

export default UdsTag;

const tagsSheet = new CSSStyleSheet();
let tagsStylesPromise = false;

let tagsTemplate = null;
let tagsTemplatePromise = false;

function ensureTagsStyles() {
    if (tagsStylesPromise) return tagsStylesPromise;

    tagsStylesPromise = (async () => {
        const cssUrl = new URL('./uds-tags.css?v=' + window.__DEV_BUILD__, import.meta.url);
        const response = await fetch(cssUrl);
        const css = await response.text();
        await tagsSheet.replace(css);
    })();

    return tagsStylesPromise;
}

function ensureTagsTemplate() {
    if (tagsTemplatePromise) return tagsTemplatePromise;

    tagsTemplatePromise = (async () => {
        const htmlUrl = new URL('./uds-tags.html?v=' + window.__DEV_BUILD__, import.meta.url);
        const response = await fetch(htmlUrl);
        const templateText = await response.text();

        tagsTemplate = document.createElement('template');
        tagsTemplate.innerHTML = templateText;
    })();

    return tagsTemplatePromise;
}

class UdsTags extends HTMLElement {
    _slot = null;

    static get observedAttributes() {
        return ['type', 'variant', 'size', 'disabled'];
    }

    constructor() {
        super();

        this._onSlotChange = this._onSlotChange.bind(this);
        this._onRemove = this._onRemove.bind(this);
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

        this._slot.addEventListener('slotchange', this._onSlotChange);
        this.addEventListener('remove', this._onRemove);
    }

    disconnectedCallback() {
        this._slot.removeEventListener('slotchange', this._onSlotChange);
        this.removeEventListener('remove', this._onRemove);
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
        if (!this.hasAttribute('variant')) this.variant = 'fill';
        if (!this.hasAttribute('size')) this.size = 'small';
    }

    async _render() {
        if (!this.shadowRoot || this._slot) return;

        await Promise.all([
            ensureTagsStyles(),
            ensureTagsTemplate()
        ]);

        this.shadowRoot.adoptedStyleSheets = [tagsSheet];
        this.shadowRoot.appendChild(tagsTemplate.content.cloneNode(true));

        this._slot = this.shadowRoot.querySelector('slot');

        this._updateState();
        this._resolveReady();
    }

    _updateState() {
        if (!this._slot) return;

        this.tags.forEach(tag => {
            tag.type = this.type;
            tag.variant = this.variant;
            tag.size = this.size;
            tag.disabled = this.disabled;
        });
    }

    _onSlotChange() {
        this._updateState();
    }

    _onRemove(event) {
        const tag = event.target;

        if (tag.parentElement !== this) return;

        tag.remove();

        this.dispatchEvent(new CustomEvent('change', {
            bubbles: true,
            composed: true,
            detail: { value: this.value }
        }));
    }

    get tags() {
        return [...this.querySelectorAll(':scope > uds-tag')];
    }

    get value() {
        return this.tags.map(tag => tag.value).join(',');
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
}

customElements.define('uds-tags', UdsTags);

export default UdsTags;

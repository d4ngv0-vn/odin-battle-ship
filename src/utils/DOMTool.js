
class DOMTool {
    constructor() {
        this.content = document.querySelector('#content');
    }

    create(tag, cl = [], id = '', cont = '') {
        const dom = document.createElement(tag);
        cl.forEach((c) => {
            dom.classList.add(c);
        });
        dom.id = id;
        dom.textContent = cont;
        return dom;
    }

    append(dom, children) {
        for (const child of children) {
            dom.appendChild(child);
        }
    }

    render(children) {
        this.content.replaceChildren();
        for (const child of children) {
            this.content.appendChild(child);
        }
    }

    clear(dom) {
        dom.replaceChildren();
    }

    getContent() {
        return this.content;
    }
}

const DomTool = new DOMTool();

export default DomTool;
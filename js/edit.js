let editable = true;

function toggleEdit() {
    editable = !editable;
    document.querySelectorAll('[contenteditable]').forEach(el => {
        el.setAttribute('contenteditable', editable);
    });
}

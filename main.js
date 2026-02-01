
const newtext = document.getElementById('newtext');
const items = document.getElementById('items');


function addItem() {
    const itemText = newtext.value.trim();
    if (itemText !== '') {
        createListItem(itemText);
        newtext.value = '';
    }
};
newtext.addEventListener('keydown', e => {
    if(e.key === 'Enter'){
        addItem();
    }
});

function createListItem(text) {
    const li = document.createElement('li');
    li.textContent = text;
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Удалить';
    deleteButton.onclick = function() {
    items.removeChild(li); 
    };

    li.appendChild(deleteButton);
    items.appendChild(li); 
}






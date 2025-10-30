// In-memory database implementation (no native dependencies required)
let items = [];

function init() {
    console.log('Using in-memory database');
    items = [];
    return Promise.resolve();
}

async function teardown() {
    items = [];
    return Promise.resolve();
}

async function getItems() {
    return Promise.resolve([...items]);
}

async function getItem(id) {
    return Promise.resolve(items.find((item) => item.id === id));
}

async function storeItem(item) {
    items.push({ ...item });
    return Promise.resolve();
}

async function updateItem(id, item) {
    const index = items.findIndex((i) => i.id === id);
    if (index !== -1) {
        items[index] = { ...items[index], ...item, id };
    }
    return Promise.resolve();
}

async function removeItem(id) {
    items = items.filter((item) => item.id !== id);
    return Promise.resolve();
}

module.exports = {
    init,
    teardown,
    getItems,
    getItem,
    storeItem,
    updateItem,
    removeItem,
};

// MODELS
const Product = Backbone.Model.extend({
  defaults: { name: '', price: 0, image: '' }
});

const Client = Backbone.Model.extend({
  defaults: { name: '', card: '', address: '' }
});

// COLLECTIONS
const ProductList = Backbone.Collection.extend({ model: Product });
const ClientList = Backbone.Collection.extend({ model: Client });

const products = new ProductList();
const clients = new ClientList();

// VIEWS

// Product Item View
const ProductItemView = Backbone.View.extend({
  tagName: 'div',
  className: 'product-item',
  template: _.template(`
    <strong><%= name %></strong><br>
    Price: $<%= price %><br>
    <img src="<%= image %>" /><br>
    <button class="edit">Edit</button>
    <button class="delete">Delete</button>
  `),

  events: {
    'click .delete': 'removeProduct',
    'click .edit': 'editProduct'
  },

  render() {
    this.$el.html(this.template(this.model.toJSON()));
    return this;
  },

  removeProduct() {
    this.model.collection.remove(this.model);
    this.remove();
  },

  editProduct() {
  // Fill modal inputs with current product info
  $('#edit-p-name').val(this.model.get('name'));
  $('#edit-p-price').val(this.model.get('price'));
  $('#edit-p-img-file').val('');
  
  // Store reference to the product being edited
  window.editingProduct = this.model;

  // Show modal
  $('#edit-modal').css('display', 'block');
}

});

// Product List View
const ProductListView = Backbone.View.extend({
  el: '#product-list',
  initialize() { this.listenTo(products, 'add remove change', this.render); },
  render() {
    this.$el.empty();
    products.each(model => {
      const view = new ProductItemView({ model });
      this.$el.append(view.render().el);
    });
    return this;
  }
});

// Shop List View
// Shop List View
const ShopListView = Backbone.View.extend({
  el: '#shop-list',
  initialize() { this.listenTo(products, 'add remove change', this.render); },
  template: _.template(`
    <div class="shop-item">
      <strong>Product Name:</strong> <%= name %><br>
      <strong>Price:</strong> $<%= price %><br>
      <img src="<%= image %>" /><br>
    </div>
  `),
  render() {
    this.$el.empty();
    products.each(model => {
      this.$el.append(this.template(model.toJSON()));
    });
    return this;
  }
});


// Client Item View
const ClientItemView = Backbone.View.extend({
  tagName: 'div',
  className: 'client-item',
  template: _.template(`
    <strong><%= name %></strong><br>
    Card: <%= card %><br>
    Address: <%= address %><br>
  `),
  render() {
    this.$el.html(this.template(this.model.toJSON()));
    return this;
  }
});

// Client List View
const ClientListView = Backbone.View.extend({
  el: '#client-list',
  initialize() { this.listenTo(clients, 'add', this.render); },
  render() {
    this.$el.empty();
    clients.each(model => {
      const view = new ClientItemView({ model });
      this.$el.append(view.render().el);
    });
    return this;
  }
});

// Initialize views
const productListView = new ProductListView();
const shopListView = new ShopListView();
const clientListView = new ClientListView();

// EVENT HANDLERS
window.editingProduct = null;

$('#add-product').on('click', () => {
  const name = $('#p-name').val();
  const price = $('#p-price').val();
  const fileInput = $('#p-img-file')[0];

  if (!name || !price) return alert('Fill all required fields!');

  const saveProduct = (imageData) => {
    if (window.editingProduct) {
      window.editingProduct.set({ name, price, image: imageData });
      window.editingProduct = null;
    } else {
      products.add({ name, price, image: imageData });
    }
    $('#p-name').val('');
    $('#p-price').val('');
    $('#p-img-file').val('');
  };

  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      saveProduct(e.target.result);
    };
    reader.readAsDataURL(fileInput.files[0]);
  } else if (window.editingProduct) {
    saveProduct(window.editingProduct.get('image'));
  } else {
    alert('Please select an image!');
  }
});

$('#add-client').on('click', () => {
  const name = $('#c-name').val();
  const card = $('#c-card').val();
  const address = $('#c-address').val();

  if (!name || !card || !address) return alert('Fill all fields!');

  clients.add({ name, card, address });

  $('#c-name').val('');
  $('#c-card').val('');
  $('#c-address').val('');
});

// VOLUME CONTROL
const audio = document.getElementById('bg-audio');
const volumeIcon = document.getElementById('volume-icon');

volumeIcon.addEventListener('click', () => {
  if (audio.muted) {
    audio.muted = false;
    volumeIcon.src = 'img/volume-on.png';
    audio.play();
  } else {
    audio.muted = true;
    volumeIcon.src = 'img/volume-off.png';
  }
});
// Close modal when clicking X
$('#close-modal').on('click', () => {
  $('#edit-modal').css('display', 'none');
  window.editingProduct = null;
});

// Save changes from modal
$('#save-edit-product').on('click', () => {
  const name = $('#edit-p-name').val();
  const price = $('#edit-p-price').val();
  const fileInput = $('#edit-p-img-file')[0];

  if (!name || !price) return alert('Fill all required fields!');

  const saveProduct = (imageData) => {
    if (window.editingProduct) {
      window.editingProduct.set({ name, price, image: imageData });
      window.editingProduct = null;
    }
    $('#edit-modal').css('display', 'none');
  };

  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      saveProduct(e.target.result);
    };
    reader.readAsDataURL(fileInput.files[0]);
  } else if (window.editingProduct) {
    saveProduct(window.editingProduct.get('image'));
  } else {
    alert('Please select an image!');
  }
});

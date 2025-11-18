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
        <button class="delete">Delete</button>
      `),

      events: {
        'click .delete': 'removeProduct'
      },

      render() {
        this.$el.html(this.template(this.model.toJSON()));
        return this;
      },

      removeProduct() {
        this.model.collection.remove(this.model);
        this.remove();
      }
    });

    // Product List View
    const ProductListView = Backbone.View.extend({
      el: '#product-list',

      initialize() {
        this.listenTo(products, 'add remove change', this.render);
      },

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
    const ShopListView = Backbone.View.extend({
      el: '#shop-list',

      initialize() {
        this.listenTo(products, 'add remove change', this.render);
      },

      template: _.template(`
        <div>
          <strong><%= name %></strong><br>
          <img src="<%= image %>" /><br>
          <em>$<%= price %></em>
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

      initialize() {
        this.listenTo(clients, 'add', this.render);
      },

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

    $('#add-product').on('click', () => {
      const name = $('#p-name').val();
      const price = $('#p-price').val();
      const imageFile = $('#p-img-file')[0].files[0];
      if (!imageFile) return alert('Please upload an image!');
      const image = URL.createObjectURL(imageFile);

      if (!name || !price || !image) return alert('Fill all fields!');

      products.add({ name, price, image });

      $('#p-name').val('');
      $('#p-price').val('');
      $('#p-img').val('');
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
    const audio = document.getElementById('bg-audio');
const volumeIcon = document.getElementById('volume-icon');

volumeIcon.addEventListener('click', () => {
  if (audio.muted) {
    audio.muted = false;
    volumeIcon.src = 'img/volume-on.png'; // switch to volume on icon
    audio.play(); // play if not already
  } else {
    audio.muted = true;
    volumeIcon.src = 'img/volume-off.png'; // switch to volume off icon
  }
});

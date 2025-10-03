const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  products: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    }
  }]
}, {
  timestamps: true
});

// Método para calcular el total de productos en el carrito
cartSchema.methods.getTotalProducts = function() {
  return this.products.reduce((total, item) => total + item.quantity, 0);
};

// Método para calcular el total del carrito
cartSchema.methods.getTotalPrice = async function() {
  await this.populate('products.product');
  return this.products.reduce((total, item) => {
    return total + (item.product.price * item.quantity);
  }, 0);
};

module.exports = mongoose.model('Cart', cartSchema);

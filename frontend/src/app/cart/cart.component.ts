import { Component } from '@angular/core';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {

  cartItems: any[] = [];

  constructor() {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
  }

  get pizzas() {
    return this.cartItems.filter(i => i.type === 'pizza');
  }

  get ingredients() {
    return this.cartItems.filter(i => i.type === 'ingredient');
  }

  increaseQty(item: any) {
    item.quantity++;
    this.save();
  }

  decreaseQty(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      this.save();
    }
  }

  remove(item: any) {
    this.cartItems = this.cartItems.filter(
      i => !(i._id === item._id && i.type === item.type)
    );
    this.save();
  }

  getPizzaSubtotal() {
    return this.pizzas.reduce(
      (sum, p) => sum + p.price * p.quantity, 0
    );
  }

  getIngredientTotal() {
    return this.ingredients.reduce(
      (sum, i) => sum + i.price, 0
    );
  }

  getGrandTotal() {
    return this.getPizzaSubtotal() + this.getIngredientTotal();
  }

  clearCart() {
    this.cartItems = [];
    localStorage.removeItem('cart');
    window.dispatchEvent(new Event('storage'));

  }

  save() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
    window.dispatchEvent(new Event('storage'));
  }
}

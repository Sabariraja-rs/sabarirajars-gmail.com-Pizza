import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-pizza-list',
  templateUrl: './pizza-list.component.html',
  styleUrls: ['./pizza-list.component.css']
})
export class PizzaListComponent {

  pizzas: any[] = [];
  cartCount = 0;

  private API_URL = 'http://localhost:3000/api/pizzas';

  constructor(private http: HttpClient) {
    this.loadPizzas();
  }

  loadPizzas() {
    this.http.get<any[]>(this.API_URL).subscribe(data => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');

      this.pizzas = data.map(p => ({
        ...p,
        inCart: cart.some((c: any) => c._id === p._id && c.type === 'pizza')
      }));

      this.cartCount = cart.filter((c: any) => c.type === 'pizza').length;
    });
  }

  addToCart(pizza: any) {
    const data = localStorage.getItem('cart');
    let cart = data ? JSON.parse(data) : [];

    const exists = cart.find(
      (item: any) => item._id === pizza._id && item.type === 'pizza'
    );

    if (!exists) {
      cart.push({
        _id: pizza._id,
        type: 'pizza',
        foodtype: pizza.type,
        name: pizza.name,
        price: pizza.price,
        image: pizza.image,
        quantity: 1
      });

      pizza.inCart = true;
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('storage'));
    this.cartCount = cart.filter((c: any) => c.type === 'pizza').length;
  }

  removeFromCart(pizza: any) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');

    cart = cart.filter(
      (item: any) => !(item._id === pizza._id && item.type === 'pizza')
    );

    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('storage'));
    pizza.inCart = false;
    this.cartCount = cart.filter((c: any) => c.type === 'pizza').length;
  }
}


import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-pizza-detail',
  templateUrl: './pizza-detail.component.html',
  styleUrls: ['./pizza-detail.component.css']
})
export class PizzaDetailComponent {

  ingredients: any[] = [];
  ingredientstotal: number = 0;
  private API_URL = 'http://localhost:3000/api/ingredients';

  constructor(private http: HttpClient) {
    this.loadIngredients();
  }

  loadIngredients() {
    this.http.get<any[]>(this.API_URL).subscribe(data => {

      const cart = JSON.parse(localStorage.getItem('cart') || '[]');

      this.ingredients = data.map(ing => ({
        ...ing,
        inCart: cart.some(
          (c: any) => c._id === ing._id && c.type === 'ingredient'
        )
      }));
      this.ingredientstotal = cart
        .filter((i: any) => i.type === 'ingredient')
        .reduce((sum: number, i: any) => sum + i.price, 0);
    });
  }

  toggleIngredient(ing: any, event: any) {

    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (event.target.checked) {
      cart.push({
        _id: ing._id,
        type: 'ingredient',
        name: ing.tname,
        price: ing.price,
        image: ing.image
      });
      ing.inCart = true;
    } else {
      cart = cart.filter(
        (item: any) => !(item._id === ing._id && item.type === 'ingredient')
      );
      ing.inCart = false;
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('storage'));

    this.ingredientstotal = cart
      .filter((i: any) => i.type === 'ingredient')
      .reduce((sum: number, i: any) => sum + i.price, 0);
  }

}




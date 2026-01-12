import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  cartCount = 0;

  ngOnInit() {
    this.loadCartCount();
    window.addEventListener('storage', () => {
      this.loadCartCount();
    });
  }

  loadCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    window.dispatchEvent(new Event('storage'));
    this.cartCount = cart.filter((item: any) => item.type === 'pizza').length;
  }
}

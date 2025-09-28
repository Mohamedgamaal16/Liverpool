import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sellessection',
  templateUrl: './sellessection.html',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./sellessection.css']
})
export class Sellessection {
  selectedCategory: string = 'third'; // default selected tab

  categories = [
    { key: 'third', label: 'NEW | THIRD KIT' },
    { key: 'home', label: 'HOME KIT' },
    { key: 'away', label: 'AWAY KIT' }
  ];

  products = [
    {
      title: "LFC ADIDAS WOMENS 25/26 THIRD SHORT SLEEVE JERSEY",
      price: 85,
      category: 'third',
      imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=250&fit=crop',
    },
    {
      title: "LFC ADIDAS MENS 25/26 THIRD SHORT SLEEVE JERSEY",
      price: 85,
      category: 'third',
      imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=250&fit=crop',
    },
    {
      title: "LFC ADIDAS YOUTH 25/26 HOME SHORT SLEEVE JERSEY",
      price: 60,
      category: 'home',
      imageUrl: 'https://images.unsplash.com/photo-1528701800489-20be9c1e4c48?w=400&h=250&fit=crop',
    },
    {
      title: "LFC ADIDAS MENS 25/26 AWAY SHORT SLEEVE JERSEY",
      price: 90,
      category: 'away',
      imageUrl: 'https://images.unsplash.com/photo-1528701800489-20be9c1e4c48?w=400&h=250&fit=crop',
    },
    {
      title: "LFC ADIDAS KIDS 25/26 HOME MINI KIT",
      price: 50,
      category: 'home',
      imageUrl: 'https://images.unsplash.com/photo-1542293787938-c9e299b880fd?w=400&h=250&fit=crop',
    }
  ];

  get filteredProducts() {
    return this.products.filter(p => p.category === this.selectedCategory);
  }

  setCategory(category: string) {
    this.selectedCategory = category;
  }
}

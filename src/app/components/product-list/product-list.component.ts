import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from 'src/app/models/model';
import { ProductService } from 'src/app/services/product.service';


@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {

  constructor(private router: Router, private productService: ProductService) {

  }

  products: Product[] = [

  ];

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe((value) => {
      this.products = value;
    });
  };


  delete(a: any) {
    this.productService.deleteProduct(a).subscribe(() => {
      this.loadProducts();
    });
  }



}



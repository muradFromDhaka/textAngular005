import { Injectable } from '@angular/core';
import { Product } from '../models/model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'http://localhost:3000/products'

  constructor(private http: HttpClient) { }

  getProducts() {
    return this.http.get<Product[]>(this.apiUrl);
  }


  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(this.apiUrl + "/" + id);
  }

  addProduct(product: Product) {
    return this.http.post<Product>(this.apiUrl, product);
  }

  updateProduct(id: number, product: Product) {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product);
  }

  deleteProduct(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }


  // private productList: Product[] = [

  // ];





  // getProducts(): Product[] {
  //   return [...this.productList];
  // }

  // getProductById(id: number): Product | undefined {
  //   return this.productList.find(p => p.id === id)
  // }


  // addProduct(product: Omit<Product, 'id'>): void {
  //   const newId = this.productList.length > 0 ? Math.max(...this.productList.map(p => p.id)) + 1 : 1;
  //   const newProduct : Product = {
  //     id: newId,
  //     name: product.name,
  //     price: product.price,
  //     category: product.category,
  //     image: product.image
  //     };
  //   this.productList.push(newProduct);


  // }

  // // addProduct2(product: any): void {
  // //   this.productList.push(product);
  // // }

  // updateProduct(id: number, updatedData: Partial<Product> ): boolean {
  //   const index = this.productList.findIndex(p => p.id === id);
  //   if(index !== -1){
  //     this.productList[index] = updatedData as Product;
  //     return true;
  //   }
  //   return false;
  // }

  // delteProduct(id: number): boolean {
  //   const index = this.productList.findIndex(p => p.id === id);
  //   if (index !== -1) {
  //     this.productList.splice(index, 1);
  //     return true;
  //   }
  //   return false;
  // }

}

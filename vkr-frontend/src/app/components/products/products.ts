import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { Product } from '../../models/product';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.scss']
})
export class ProductsComponent implements OnInit {

  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchQuery: string = '';
  loading = true;

  // Форма добавления продукта (для админа)
  isAdmin = false;
  showAddForm = false;
  newProduct = {
    name: '',
    caloriesPer100g: 0,
    proteinPer100g: 0,
    fatPer100g: 0,
    carbsPer100g: 0
  };

  // Редактирование продукта
  editingProduct: Product | null = null;
  editForm = {
    name: '',
    caloriesPer100g: 0,
    proteinPer100g: 0,
    fatPer100g: 0,
    carbsPer100g: 0
  };

  // Сообщения об ошибках (если нужно отображать под полями — добавьте соответствующие блоки в HTML)
  addFormErrors = {
    calories: '',
    protein: '',
    fat: '',
    carbs: ''
  };

  editFormErrors = {
    calories: '',
    protein: '',
    fat: '',
    carbs: ''
  };

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.hasRole('ROLE_ADMIN');
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.apiService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.filteredProducts = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  search(): void {
    if (!this.searchQuery.trim()) {
      this.filteredProducts = this.products;
      return;
    }
    const q = this.searchQuery.toLowerCase();
    this.filteredProducts = this.products.filter(p =>
      p.name.toLowerCase().includes(q)
    );
  }

  // Валидация значений (неотрицательные числа)
  validateNutrients(nutrients: {
    caloriesPer100g: number,
    proteinPer100g: number,
    fatPer100g: number,
    carbsPer100g: number
  }): { isValid: boolean; errors: any } {
    const errors = {
      calories: '',
      protein: '',
      fat: '',
      carbs: ''
    };
    let isValid = true;

    if (nutrients.caloriesPer100g < 0) {
      errors.calories = 'Калории не могут быть отрицательными';
      isValid = false;
    }

    if (nutrients.proteinPer100g < 0) {
      errors.protein = 'Белки не могут быть отрицательными';
      isValid = false;
    }

    if (nutrients.fatPer100g < 0) {
      errors.fat = 'Жиры не могут быть отрицательными';
      isValid = false;
    }

    if (nutrients.carbsPer100g < 0) {
      errors.carbs = 'Углеводы не могут быть отрицательными';
      isValid = false;
    }

    return { isValid, errors };
  }

  // Валидация для формы добавления
  validateAddForm(): boolean {
    const validation = this.validateNutrients({
      caloriesPer100g: this.newProduct.caloriesPer100g,
      proteinPer100g: this.newProduct.proteinPer100g,
      fatPer100g: this.newProduct.fatPer100g,
      carbsPer100g: this.newProduct.carbsPer100g
    });
    this.addFormErrors = validation.errors;
    return validation.isValid;
  }

  // Валидация для формы редактирования
  validateEditForm(): boolean {
    const validation = this.validateNutrients({
      caloriesPer100g: this.editForm.caloriesPer100g,
      proteinPer100g: this.editForm.proteinPer100g,
      fatPer100g: this.editForm.fatPer100g,
      carbsPer100g: this.editForm.carbsPer100g
    });
    this.editFormErrors = validation.errors;
    return validation.isValid;
  }

  // Очистка ошибок в форме добавления (вызывайте в HTML при input)
  clearAddFieldError(field: string): void {
    switch(field) {
      case 'calories':
        if (this.addFormErrors.calories) this.addFormErrors.calories = '';
        break;
      case 'protein':
        if (this.addFormErrors.protein) this.addFormErrors.protein = '';
        break;
      case 'fat':
        if (this.addFormErrors.fat) this.addFormErrors.fat = '';
        break;
      case 'carbs':
        if (this.addFormErrors.carbs) this.addFormErrors.carbs = '';
        break;
    }
  }

  // Очистка ошибок в форме редактирования (вызывайте в HTML при input)
  clearEditFieldError(field: string): void {
    switch(field) {
      case 'calories':
        if (this.editFormErrors.calories) this.editFormErrors.calories = '';
        break;
      case 'protein':
        if (this.editFormErrors.protein) this.editFormErrors.protein = '';
        break;
      case 'fat':
        if (this.editFormErrors.fat) this.editFormErrors.fat = '';
        break;
      case 'carbs':
        if (this.editFormErrors.carbs) this.editFormErrors.carbs = '';
        break;
    }
  }

  addNewProduct(): void {
    if (!this.newProduct.name) {
      alert("Введите название продукта");
      return;
    }

    if (!this.validateAddForm()) {
      alert("Пожалуйста, исправьте ошибки в форме:\n" +
        Object.values(this.addFormErrors).filter(e => e).join('\n'));
      return;
    }

    this.apiService.createProduct(this.newProduct).subscribe({
      next: (product) => {
        alert("Продукт успешно добавлен!");
        this.products.unshift(product);
        this.filteredProducts.unshift(product);
        this.resetAddForm();
      },
      error: (err) => {
        console.error(err);
        if (err.error?.message) {
          alert("Ошибка: " + err.error.message);
        } else {
          alert("Ошибка при добавлении продукта");
        }
      }
    });
  }

  resetAddForm(): void {
    this.newProduct = { name: '', caloriesPer100g: 0, proteinPer100g: 0, fatPer100g: 0, carbsPer100g: 0 };
    this.addFormErrors = { calories: '', protein: '', fat: '', carbs: '' };
    this.showAddForm = false;
  }

  // Методы для редактирования
  startEdit(product: Product): void {
    this.editingProduct = product;
    this.editForm = {
      name: product.name,
      caloriesPer100g: product.caloriesPer100g,
      proteinPer100g: product.proteinPer100g,
      fatPer100g: product.fatPer100g,
      carbsPer100g: product.carbsPer100g
    };
    this.editFormErrors = { calories: '', protein: '', fat: '', carbs: '' };

    // Плавная прокрутка к форме редактирования (новый селектор для современного дизайна)
    setTimeout(() => {
      const editFormElement = document.querySelector('.glass-card .bg-warning-gradient');
      if (editFormElement) {
        editFormElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  }

  cancelEdit(): void {
    this.editingProduct = null;
    this.editForm = {
      name: '',
      caloriesPer100g: 0,
      proteinPer100g: 0,
      fatPer100g: 0,
      carbsPer100g: 0
    };
    this.editFormErrors = { calories: '', protein: '', fat: '', carbs: '' };
  }

  updateProduct(): void {
    if (!this.editingProduct || !this.editForm.name) {
      alert("Введите название продукта");
      return;
    }

    if (!this.validateEditForm()) {
      alert("Пожалуйста, исправьте ошибки в форме:\n" +
        Object.values(this.editFormErrors).filter(e => e).join('\n'));
      return;
    }

    this.apiService.updateProduct(this.editingProduct.id, this.editForm).subscribe({
      next: (updatedProduct) => {
        alert("Продукт успешно обновлён!");
        const index = this.products.findIndex(p => p.id === updatedProduct.id);
        if (index !== -1) this.products[index] = updatedProduct;
        const filteredIndex = this.filteredProducts.findIndex(p => p.id === updatedProduct.id);
        if (filteredIndex !== -1) this.filteredProducts[filteredIndex] = updatedProduct;
        this.cancelEdit();
      },
      error: (err) => {
        console.error(err);
        if (err.error?.message) {
          alert("Ошибка: " + err.error.message);
        } else {
          alert("Ошибка при обновлении продукта");
        }
      }
    });
  }

  // Метод для удаления
  deleteProduct(product: Product): void {
    const confirmed = confirm(`Вы уверены, что хотите удалить продукт "${product.name}"?`);
    if (!confirmed) return;

    this.apiService.deleteProduct(product.id).subscribe({
      next: () => {
        alert("Продукт успешно удалён!");
        this.products = this.products.filter(p => p.id !== product.id);
        this.filteredProducts = this.filteredProducts.filter(p => p.id !== product.id);
        if (this.editingProduct?.id === product.id) this.cancelEdit();
      },
      error: (err) => {
        console.error(err);
        if (err.error?.message) {
          alert("Ошибка: " + err.error.message);
        } else {
          alert("Ошибка при удалении продукта");
        }
      }
    });
  }
}

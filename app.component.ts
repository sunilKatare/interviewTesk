import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
 recipeForm!: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.recipeForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      ratings: [0, [Validators.required, Validators.min(1), Validators.max(5)]],
      prepTime: [0, [Validators.required, Validators.min(1), Validators.max(24)]],
      cookTime: [0, [Validators.required, Validators.min(1), Validators.max(24)]],
      thumbnail: [null, Validators.required],
      ingredients: this.fb.array([this.newIngredient()])
    });
  }

  hasError(controlName: string, errorName: string) {
    return this.recipeForm.get(controlName)?.touched && 
           this.recipeForm.get(controlName)?.hasError(errorName);
  }

  onSubmit() {
    if (this.recipeForm.valid) {
    const formData = this.recipeForm.value; 
    this.http.post('http://localhost:3000/recipes', formData).subscribe(res => {
      this.recipeForm.reset();
    });
  }
}
  get ingredients(): FormArray {
    return this.recipeForm.get('ingredients') as FormArray;
  }

  newIngredient(): FormGroup {
    return this.fb.group({
      quantity: ['', Validators.required],
      ingredientName: ['', Validators.required]
    });
  }


  add() {
    this.ingredients.push(this.newIngredient());
  }

  remove(index: number) {
    if (this.ingredients.length > 1) {
      this.ingredients.removeAt(index);
    }
  }
}

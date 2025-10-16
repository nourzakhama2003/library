import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Livre } from '../../models/Livre';
import { AuteurService } from '../../services/AuteurService';
import { ToastrService } from 'ngx-toastr';
import { Auteur } from '../../models/Auteur';
import { ApiResponse } from '../../models/ApiResponse';

@Component({
  selector: 'app-livre-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './livre-form.component.html',
  styleUrl: './livre-form.component.css'
})
export class LivreFormComponent implements OnInit {
  selectedImage: String | undefined;
  livreData!: Livre;
  isLoading = false;
  auteurs!: Auteur[];
  form!: FormGroup;
  isEditing!: boolean;
  constructor(private matDialogRef: MatDialogRef<LivreFormComponent>, private fb: FormBuilder, @Inject(MAT_DIALOG_DATA) data: Livre, private auteurService: AuteurService, private toast: ToastrService) {
    this.livreData = data;
    console.log(data);
    this.isEditing = !!(data && data.id);
    this.selectedImage=data.livreImage;
    console.log(this.isEditing);
  }

  ngOnInit(): void {
    this.loadAuteur();
    this.form = this.fb.group({
      titre: [this.livreData?.titre || '', Validators.required],
      auteurId: [this.livreData?.auteurId || '', [Validators.required]],
      livreImage: [this.selectedImage ]
    })
  }
  loadAuteur() {
    this.isLoading = true;
    this.auteurService.get().subscribe({
      next: (response: ApiResponse) => {
        this.auteurs = response.auteurs!;
        console.log(this.auteurs);
        this.isLoading = false;

      },
      error: (err) => {
        this.toast.error(err.error.message, 'Error');
        this.isLoading = false;
      }
    })


  }
  onClose() {
    this.matDialogRef.close()
  }
  onSubmit() {
    this.isLoading = true;
    console.log(this.form.value);

    // Check specific validation errors
    const errors: string[] = [];
    const titreValue = this.form.get('titre')?.value;
    const auteurIdValue = this.form.get('auteurId')?.value;
    const livreImage = this.form.get('livreImage')?.value;

    if (!titreValue || !titreValue.trim()) {
      errors.push('Titre is required');
    }

    if (!auteurIdValue) {
      errors.push('Please select an author');
    }

    if (errors.length > 0) {
      this.form.markAllAsTouched();
      this.toast.error(errors.join(' • '), '⚠️ Form Validation Error');
      this.isLoading = false;
      return;
    }

    // Prepare the data with proper types
    const formData = {
      titre: titreValue.trim(),
      auteurId: Number(auteurIdValue), // Cast to number
      livreImage: livreImage
    };

    console.log('Submitting data:', formData);
    this.matDialogRef.close(formData);
    this.isLoading = false;
  }
  loadImage(event: any) {

    const file = event.target?.files[0];
    if (file) {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(file);
      fileReader.onload = () => {

        this.selectedImage = fileReader.result as string;
        // Update the form control with the image data
        this.form.patchValue({
          livreImage: this.selectedImage
        });
      }
    }
  }
}

import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auteur } from '../../models/Auteur';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-auteur-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './auteur-form.component.html',
  styleUrl: './auteur-form.component.css'
})
export class AuteurFormComponent implements OnInit {
  selectedImage: String | undefined;
  auteurData!: Auteur;
  isLoading = false;
  form!: FormGroup;
  isEditing!: boolean;

  constructor(
    private matDialogRef: MatDialogRef<AuteurFormComponent>,
    private fb: FormBuilder,
    @Inject(MAT_DIALOG_DATA) data: Auteur,
    private toast: ToastrService
  ) {
    this.auteurData = data;
    console.log(data);
    this.isEditing = !!(data && data.id);
    // Set selectedImage from existing data if in edit mode
    if (this.isEditing && data.auteurImage) {
      this.selectedImage = data.auteurImage;
    }
    console.log(this.isEditing);
  }

  ngOnInit(): void {
    this.form = this.fb.group({
      nom: [this.auteurData?.nom || '', Validators.required],
      prenom: [this.auteurData?.prenom || '', Validators.required],
      auteurImage: [this.selectedImage || this.auteurData?.auteurImage || '']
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
    const nomValue = this.form.get('nom')?.value;
    const prenomValue = this.form.get('prenom')?.value;
    const auteurImage = this.form.get('auteurImage')?.value;

    if (!nomValue || !nomValue.trim()) {
      errors.push('Last name is required');
    }

    if (!prenomValue || !prenomValue.trim()) {
      errors.push('First name is required');
    }

    if (errors.length > 0) {
      this.form.markAllAsTouched();
      this.toast.error(errors.join(' • '), '⚠️ Form Validation Error');
      this.isLoading = false;
      return;
    }

    // Prepare the data with proper types
    const formData = {
      nom: nomValue.trim(),
      prenom: prenomValue.trim(),
      auteurImage: auteurImage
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
          auteurImage: this.selectedImage
        });
      }
    }
  }
}

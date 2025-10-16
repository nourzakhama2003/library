import { Component, OnInit } from '@angular/core';
import { AuteurService } from '../../services/AuteurService';
import { Auteur } from '../../models/Auteur';
import { ApiResponse } from '../../models/ApiResponse';
import { ToastrService } from 'ngx-toastr';
import { AuteurListComponent } from '../../components/auteur-list/auteur-list.component';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AuteurFormComponent } from '../../components/auteur-form/auteur-form.component';

@Component({
  selector: 'app-auteur-page',
  imports: [AuteurListComponent, MatDialogModule],
  templateUrl: './auteur-page.component.html',
  styleUrl: './auteur-page.component.css'
})
export class AuteurPageComponent implements OnInit {
  auteurs!: Auteur[];
  isLoading = false;

  constructor(
    private auteurService: AuteurService,
    private toast: ToastrService,
    private matDialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.loadAuteurs();
  }

  loadAuteurs() {
    this.isLoading = true;
    this.auteurService.get().subscribe({
      next: (response: ApiResponse) => {
    
        this.auteurs = response.auteurs!;
        this.isLoading = false;
      },
      error: (err) => {
        this.toast.error(err.error.message, 'Error');
        this.isLoading = false;
      }
    })
  }

  addAuteur(auteur?: Auteur) {
    this.isLoading = true;
    const dialogRef = this.matDialog.open(AuteurFormComponent, {
      width: '80%',
      height: '90%',
      maxHeight: '90vh',
      data: auteur || {},
      autoFocus: false
    })

    dialogRef.afterClosed().subscribe({
      next: (auteurData) => {
        if (auteurData) {
          if (auteur) {
            // Update
            this.auteurService.update(auteur.id!, auteurData).subscribe({
              next: (response: ApiResponse) => {
                const auteurIndex = this.auteurs.findIndex(a => a.id == auteur.id!)
                this.auteurs[auteurIndex] = response.auteur!;
                this.auteurs = [...this.auteurs];
                this.toast.success(`${response.message}`, 'Success');
              },
              error: (err) => {
                this.toast.error(`${err.error.message}`, 'Error');
              }
            })
          }
          else {
            // Create
            this.auteurService.save(auteurData).subscribe({
              next: (response: ApiResponse) => {
                this.auteurs = [...this.auteurs, response.auteur!];
                this.toast.success(`${response.message}`, 'Success');
              },
              error: (err) => {
                this.toast.error(`${err.error.message}`, 'Error');
              }
            })
          }
        }
        this.isLoading = false;
      }
    })
  }

  onDelete(id: number) {
    this.auteurService.delete(id).subscribe({
      next: (response: ApiResponse) => {
        this.auteurs = this.auteurs.filter(a => a.id != id);
        this.auteurs = [...this.auteurs];
        this.toast.success(`${response.message}`, 'Success');
      },
      error: (err) => {
        this.toast.error(`${err.error.message}`, 'Error');
      }
    })
  }
}

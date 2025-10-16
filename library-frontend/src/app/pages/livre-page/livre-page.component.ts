import { Component, OnInit } from '@angular/core';
import { LivreService } from '../../services/LivreService';
import { Livre } from '../../models/Livre';
import { ApiResponse } from '../../models/ApiResponse';
import { ToastrService } from 'ngx-toastr';
import { LivreListComponent } from '../../components/livre-list/livre-list.component';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { LivreFormComponent } from '../../components/livre-form/livre-form.component';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-livre-page',
  imports: [LivreListComponent, MatDialogModule, FormsModule],
  templateUrl: './livre-page.component.html',
  styleUrl: './livre-page.component.css'
})
export class LivrePageComponent implements OnInit {
  searchItem: string = "";
  livres!: Livre[];
  show = false;
  isLoading = false;
  constructor(private livreService: LivreService, private toast: ToastrService, private matDialog: MatDialog) { }


  ngOnInit(): void {
    this.loadLivres();
  }


  loadLivres() {
    this.isLoading = true;
    this.livreService.get().subscribe({
      next: (response: ApiResponse) => {

        this.livres = response.livres!;
        this.isLoading = false;

      },
      error: (err) => {
        this.toast.error(err.error.message, 'Error');
        this.isLoading = false;
      }
    })
  }
  addLivre(livre?: Livre) {
    this.isLoading = true;
    const dialogRef = this.matDialog.open(LivreFormComponent, { width: '80%', height: '90%', maxHeight: '90vh', data: livre || {}, autoFocus: false })

    dialogRef.afterClosed().subscribe({
      next: (livreData) => {
        if (livreData) {
          if (livre) {
            //update
            this.livreService.update(livre.id!, livreData).subscribe({
              next: (response: ApiResponse) => {
                const livreIndex = this.livres.findIndex(l => l.id == livre.id!)
                this.livres[livreIndex] = response.livre!;
                this.livres = [...this.livres];
                this.toast.success(`${response.message}`, 'success');
              },
              error: (err) => {
                this.toast.error(`${err.error.message}`, 'Error');
              }
            })
          }
          else {
            this.livreService.save(livreData).subscribe({
              next: (response: ApiResponse) => {
                this.livres = [...this.livres, response.livre!];
                this.toast.success(`${response.message}`, 'success');
              },
              error: (err) => {
                this.toast.error(`${err.error.message}`, 'Error');
              }
            })
          }
        }

      }
    }
    )
  }
  onDelete(id: number) {
    this.livreService.delete(id).subscribe({
      next: (response: ApiResponse) => {
        this.livres = this.livres.filter(l => l.id != id);
        this.livres = [...this.livres];
        this.toast.success(`${response.message}`, 'success');
      },
      error: (err) => {
        this.toast.error(`${err.error.message}`, 'Error');
      }
    })
  }
  searchItems() {
    if (!this.searchItem || !this.searchItem.trim()) {
      return this.livres;
    }
    return this.livres.filter(l => l.titre.toLowerCase().includes(this.searchItem.toLowerCase()));
  }

  clearSearch() {
    this.searchItem = "";
  }
}

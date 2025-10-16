import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Livre } from '../../models/Livre';
import { LivreService } from '../../services/LivreService';
import { LivreFormComponent } from '../livre-form/livre-form.component';
import { AuteurService } from '../../services/AuteurService';
import { ApiResponse } from '../../models/ApiResponse';
import { Auteur } from '../../models/Auteur';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-livre-list',
  standalone: true,
  imports: [],
  templateUrl: './livre-list.component.html',
  styleUrl: './livre-list.component.css'
})
export class LivreListComponent implements OnInit {
  isLoading = false;
  auteurs!: Auteur[];
  @Input() livres!: Livre[]
  @Output() update = new EventEmitter<Livre>();
  @Output() delete = new EventEmitter<number>();
  @Output() add = new EventEmitter<void>();
  constructor(private auteurService: AuteurService, private toast: ToastrService) { }
  ngOnInit(): void {
    this.loadAuteurs()
  }
  loadAuteurs() {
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

  getAuteurbyid(id: number) {
    const auteur = this.auteurs.find(auteur => auteur.id == id)
    return auteur?.nom;
  }
  onUpdate(livre: Livre) {
    this.update.emit(livre)
  }

  onDelete(id: number) {
    this.delete.emit(id);
  }

  onAdd() {
    this.add.emit();
  }
}

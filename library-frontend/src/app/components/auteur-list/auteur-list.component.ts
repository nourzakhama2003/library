import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Auteur } from '../../models/Auteur';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-auteur-list',
  standalone: true,
  imports: [],
  templateUrl: './auteur-list.component.html',
  styleUrl: './auteur-list.component.css'
})
export class AuteurListComponent implements OnInit {
  isLoading = false;
  @Input() auteurs!: Auteur[]
  @Output() update = new EventEmitter<Auteur>();
  @Output() delete = new EventEmitter<number>();
  @Output() add = new EventEmitter<void>();

  constructor(private toast: ToastrService) { }

  ngOnInit(): void {
  }

  onUpdate(auteur: Auteur) {
    this.update.emit(auteur)
  }

  onDelete(id: number) {
    this.delete.emit(id);
  }

  onAdd() {
    this.add.emit();
  }
}

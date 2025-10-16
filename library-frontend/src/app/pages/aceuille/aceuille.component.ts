import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-aceuille',
  standalone:true,
  imports: [],
  templateUrl: './aceuille.component.html',
  styleUrl: './aceuille.component.css'
})
export class AceuilleComponent {
  features = [
    {
      icon: '📚',
      title: 'Vaste Collection',
      description: 'Accédez à des milliers de livres, des classiques aux nouveautés, dans tous les genres.'
    },
    {
      icon: '🔎',
      title: 'Recherche Intelligente',
      description: 'Trouvez rapidement ce que vous cherchez grâce à notre moteur de recherche avancé et intuitif.'
    },
    {
      icon: '👤',
      title: 'Espace Personnel',
      description: 'Gérez vos prêts, vos favoris et votre historique de lecture en toute simplicité.'
    }
  ];
}

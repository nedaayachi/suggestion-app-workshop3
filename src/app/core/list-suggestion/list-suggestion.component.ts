import { Component } from '@angular/core';
import { Suggestion } from '../../models/suggestion';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list-suggestion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent {
  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: 'Une journée pour renforcer la cohésion d\'équipe.',
      category: 'Événements',
      date: new Date(),
      status: 'acceptee',
      nbLikes: 10
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Optimiser le flux de réservation pour les clients.',
      category: 'Technologie',
      date: new Date(),
      status: 'en_attente',
      nbLikes: 5
    },
    {
      id: 3,
      title: 'Mise en place d\'un système de récompense',
      description: 'Récompenser les employés les plus performants.',
      category: 'Ressources Humaines',
      date: new Date(),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 4,
      title: 'Moderniser l\'interface utilisateur',
      description: 'Refondre le design pour une meilleure expérience.',
      category: 'Technologie',
      date: new Date(),
      status: 'en_attente',
      nbLikes: 0
    }
  ];

  searchTerm: string = '';
  favorites: Suggestion[] = [];

  onLike(suggestion: Suggestion) {
    suggestion.nbLikes++;
  }

  onAddFavorite(suggestion: Suggestion) {
    if (!this.favorites.includes(suggestion)) {
      this.favorites.push(suggestion);
      alert('Ajouté aux favoris !');
    }
  }

  get filteredSuggestions() {
    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      s.category.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './suggestion-list.component.html',
  styleUrl: './suggestion-list.component.css'
})
export class SuggestionListComponent {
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

  constructor(private router: Router) {}

  onLike(suggestion: Suggestion) {
    suggestion.nbLikes++;
  }

  onAddFavorite(suggestion: Suggestion) {
    if (!this.favorites.includes(suggestion)) {
      this.favorites.push(suggestion);
      alert('Ajouté aux favoris !');
    }
  }

  onDetails(id: number) {
    this.router.navigate(['/suggestions', id]);
  }

  get filteredSuggestions() {
    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      s.category.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}

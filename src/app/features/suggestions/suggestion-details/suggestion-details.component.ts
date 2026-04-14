import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './suggestion-details.component.html',
  styleUrl: './suggestion-details.component.css'
})
export class SuggestionDetailsComponent implements OnInit {
  suggestion: Suggestion | undefined;

  private suggestions: Suggestion[] = [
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

  constructor(private activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.suggestion = this.suggestions.find(s => s.id === id);
  }
}

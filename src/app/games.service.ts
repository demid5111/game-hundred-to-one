import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';

@Injectable()
export class GamesService {
  public round: number;
  private games: any[] = [];

  constructor(private http: HttpClient) {
  }

  public getGames() {
    if (this.games.length > 0) {
      return Observable.of(this.games);
    }
    return this.loadDemoGame().map(game => {
      this.games = [game];
      return this.games;
    });
  }

  public getGame(id: number) {
    return this.getGames().map(games => games.find(game => game.id === id));
  }

  public saveGame(game: any) {
    game.id = Date.now();
    this.games.push(game);
    return Observable.of(game);
  }

  public updateGame(id: number, game: any) {
    const index = this.games.findIndex(item => item.id === id);
    if (index !== -1) {
      game.id = id;
      this.games[index] = game;
    }
    return Observable.of(game);
  }

  public deleteGame(id: number) {
    this.games = this.games.filter(game => game.id !== id);
    return Observable.of(null);
  }

  private loadDemoGame() {
    return this.http.get('/assets/answers/answers.example.json').map(rounds => ({
      id: 1,
      desc: 'Демонстрационная игра',
      firstQuestion: this.createQuestion(rounds[0]),
      doubleQuestion: this.createQuestion(rounds[1]),
      inversedQuestion: this.createQuestion(rounds[2])
    }));
  }

  private createQuestion(round: any) {
    return {
      text: round.question,
      answers: round.answers.map(answer => ({
        text: answer.answer,
        score: answer.quantity
      }))
    };
  }
}

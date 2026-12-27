import { Component, OnInit } from '@angular/core';
import { GamesService} from '../games.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {

  games: any;
  newgame: any = {
    desc: '',
    firstQuestion: {
      text: '',
      answers: []
    },
    doubleQuestion: {
      text: '',
      answers: []
    },
    inversedQuestion: {
      text: '',
      answers: []
    }
  };
  firstAnswer: any = { text: '', score: 0 };
  doubleAnswer: any = { text: '', score: 0 };
  inversedAnswer: any = { text: '', score: 0 };

  constructor(private gamesService: GamesService) {
  }

  ngOnInit() {
    this.gamesService.getGames().subscribe(
      res => {
        this.games = res;
      }
    );
  }

  public removeFromFirstQuestion(a: any) {
    this.newgame.firstQuestion.answers = this.newgame.firstQuestion.answers.filter(obj =>  obj !== a);
  }

  public removeFromDoubleQuestion(a: any) {
    this.newgame.doubleQuestion.answers = this.newgame.doubleQuestion.answers.filter(obj =>  obj !== a);
  }

  public removeFromInversedQuestion(a: any) {
    this.newgame.inversedQuestion.answers = this.newgame.inversedQuestion.answers.filter(obj =>  obj !== a);
  }

  public addFirstAnswer() {
    this.newgame.firstQuestion.answers.push({ text: this.firstAnswer.text, score: this.firstAnswer.score });
  }

  public addDoubleAnswer() {
    this.newgame.doubleQuestion.answers.push({ text: this.doubleAnswer.text, score: this.doubleAnswer.score });
  }

  public addInversedAnswer() {
    this.newgame.inversedQuestion.answers.push({ text: this.inversedAnswer.text, score: this.inversedAnswer.score });
  }

  public updateGame(id: number) {

  }

  public deleteGame(game: any) {
    this.gamesService.deleteGame(game.id).subscribe(() => {
      this.gamesService.getGames().subscribe(games => { this.games = games; });
    });
  }

  public createGame() {
    this.gamesService.saveGame(this.newgame).subscribe(() => {
      this.gamesService.getGames().subscribe(
        games => {
          this.games = games;
        }
      );
    });
  }

}

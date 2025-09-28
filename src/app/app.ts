import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Homesection } from './homesection/homesection';
import { Sellessection } from './sellessection/sellessection';
import { Fixtures } from './fixtures/fixtures';
import { Topscorers } from './topscorers/topscorers';
import { Clubcommunity } from './clubcommunity/clubcommunity';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Footer,Homesection,Sellessection,Fixtures,Topscorers,Clubcommunity],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('liverpool');
}
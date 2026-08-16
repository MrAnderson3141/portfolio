import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [],
  standalone: true,
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent {

  private portfolio: number = 0; 
  private router = inject(Router);
  
  GoToForgetMeNot(){
    this.router.navigate(['/ForgetMeNot']);
  }

  GoToTurtleFamily(){
    this.router.navigate(['/TurtleFamily']);
  }

  GoToGeneraTerre(){
    this.router.navigate(['/GeneraTerre']);
  }

  GoToPortfolio(){
    this.portfolio++
    if (this.portfolio==5){
      window.location.href="https://youtu.be/Vi5hxnebtVk";
      this.portfolio=0;
    }
  }

  GoToSonic(){
    this.router.navigate(['/Sonic']);
  }
}

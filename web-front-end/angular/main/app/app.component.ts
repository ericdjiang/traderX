import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from './service/auth.service';
import { ThemeService } from './service/theme.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
    showHeader = false;

    constructor(public themeService: ThemeService, private router: Router, private authService: AuthService) {}

    ngOnInit(): void {
        this.router.events.pipe(
            filter(event => event instanceof NavigationEnd)
        ).subscribe((event: NavigationEnd) => {
            this.showHeader = event.url !== '/login' && this.authService.isLoggedIn();
        });

        this.authService.isAuthenticated$.subscribe(isAuth => {
            this.showHeader = this.router.url !== '/login' && isAuth;
        });
    }
}
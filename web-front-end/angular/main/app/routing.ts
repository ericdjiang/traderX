import { Routes } from '@angular/router';
import { AccountComponent } from './accounts/account.component';
import { AuthGuard } from './auth.guard';
import { LoginComponent } from './login/login.component';
import { PageNotFoundComponent } from './page-not-found.component';
import { TradeComponent } from './trade/trade.component';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'trade', component: TradeComponent, canActivate: [AuthGuard] },
    { path: 'account', component: AccountComponent, canActivate: [AuthGuard] },
    { path: '', redirectTo: '/trade', pathMatch: 'full' },
    { path: '**', component: PageNotFoundComponent }
];
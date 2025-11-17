import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../service/auth.service';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authService: jasmine.SpyObj<AuthService>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const authServiceSpy = jasmine.createSpyObj('AuthService', ['login']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      declarations: [LoginComponent],
      imports: [FormsModule],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should login successfully and navigate to trade', () => {
    authService.login.and.returnValue(true);
    component.username = 'demo';
    component.password = 'demo';

    component.onSubmit();

    expect(authService.login).toHaveBeenCalledWith('demo', 'demo');
    expect(router.navigate).toHaveBeenCalledWith(['/trade']);
    expect(component.errorMessage).toBe('');
  });

  it('should show error on failed login', () => {
    authService.login.and.returnValue(false);
    component.username = 'wrong';
    component.password = 'wrong';

    component.onSubmit();

    expect(authService.login).toHaveBeenCalledWith('wrong', 'wrong');
    expect(router.navigate).not.toHaveBeenCalled();
    expect(component.errorMessage).toBe('Invalid username or password');
  });
});
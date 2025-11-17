@NgModule({ declarations: [AppComponent, HeaderComponent, PageNotFoundComponent, LoginComponent],
    bootstrap: [AppComponent], imports: [BrowserModule,
        CommonModule,
        FormsModule,
        TradeModule,
        AccountsModule,
        AgGridModule,
        RouterModule.forRoot(routes)], providers: [provideHttpClient(withInterceptorsFromDi(), withJsonpSupport())] })
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { App } from './app';
import { ContactComponent } from './components/contact/contact';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the landing page sections', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Lo especial');
    expect(compiled.querySelector('#historia')).toBeTruthy();
    expect(compiled.querySelector('#productos')).toBeTruthy();
    expect(compiled.querySelector('#galeria')).toBeTruthy();
    expect(compiled.querySelector('#proceso')).toBeTruthy();
    expect(compiled.querySelector('#contacto')).toBeTruthy();
  });

  it('should keep the contact form invalid until required fields are filled', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const contact = fixture.debugElement.query(By.directive(ContactComponent)).componentInstance as ContactComponent;

    contact.submit();

    expect(contact.form.invalid).toBe(true);
    expect(contact.form.controls.name.touched).toBe(true);
  });
});

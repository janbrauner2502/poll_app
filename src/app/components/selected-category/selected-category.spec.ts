import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectedCategory } from './selected-category';

describe('SelectedCategory', () => {
  let component: SelectedCategory;
  let fixture: ComponentFixture<SelectedCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectedCategory],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectedCategory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

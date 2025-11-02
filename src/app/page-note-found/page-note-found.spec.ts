import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageNoteFound } from './page-note-found';

describe('PageNoteFound', () => {
  let component: PageNoteFound;
  let fixture: ComponentFixture<PageNoteFound>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageNoteFound]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageNoteFound);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
